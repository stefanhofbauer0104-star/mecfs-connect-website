'use strict';
const $=sel=>document.querySelector(sel);
const $$=sel=>Array.from(document.querySelectorAll(sel));
const burger=$('#hamburger'), menu=$('#menu'), mode=$('#mode'), choices=$('#choices');
const welcome=$('#welcome'), film=$('#film'), player=$('#film video');
const cta='Startinfo & Verlosung';
$$('[data-cta]').forEach(x=>x.textContent=cta);
const callout=document.createElement('button');
callout.className='primary nav-cta';
callout.textContent=cta;
callout.setAttribute('data-start','');
menu.append(callout);
function toggleMenu(open){
  menu.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',String(open));
  burger.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');
  $('#hamburger use').setAttribute('href',open?'#close':'#bars');
}
function toggleMode(open){
  mode.setAttribute('aria-expanded',String(open));
  choices.hidden=!open;
}
burger.addEventListener('click',()=>toggleMenu(!menu.classList.contains('open')));
menu.addEventListener('click',()=>toggleMenu(false));
mode.addEventListener('click',()=>toggleMode(choices.hidden));
document.addEventListener('click',e=>{
  if(!e.target.closest('.modes'))toggleMode(false);
  if(!e.target.closest('#hamburger,#menu'))toggleMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!choices.hidden){toggleMode(false);mode.focus()}
    if(menu.classList.contains('open')){toggleMenu(false);burger.focus()}
  }
});
$$('[data-mode]').forEach(b=>b.onclick=()=>{
  document.documentElement.dataset.theme=b.dataset.mode;
  $('#mode use').setAttribute('href',b.querySelector('use').getAttribute('href'));
  $$('[data-mode]').forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
  toggleMode(false);mode.focus();
});
function selectStartOption(draw,focus){
  const first=$('#notify-option'), second=$('#draw-option');
  first.setAttribute('aria-pressed',String(!draw));
  second.setAttribute('aria-pressed',String(draw));
  $('#notify-panel').hidden=draw;
  $('#draw-panel').hidden=!draw;
  if(focus)(draw?second:first).focus({preventScroll:true});
  welcome.scrollTop=0;
}
$('#notify-option').onclick=()=>selectStartOption(false,false);
$('#draw-option').onclick=()=>selectStartOption(true,false);
$('#to-draw').onclick=()=>selectStartOption(true,true);
$('#to-notify').onclick=()=>selectStartOption(false,true);
function showForm(){
  toggleMenu(false);
  selectStartOption(false,false);
  welcome.showModal();
  welcome.querySelector('[data-close]').focus({preventScroll:true});
}
$$('[data-start]').forEach(b=>b.onclick=showForm);
$$('[data-video]').forEach(b=>b.onclick=()=>{
  film.showModal();
  player.play().catch(()=>{ /* Der Player hat eigene Bedienelemente. */ });
});
$('.discover-preview').addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const preview=$('#entdecken-bild');
  if(!preview.showModal)return;
  event.preventDefault();
  preview.showModal();
  preview.scrollTop=0;
});
$$('dialog').forEach(d=>{
  d.querySelector('[data-close]').onclick=()=>d.close();
  d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  });
});
film.addEventListener('close',()=>player.pause());
const copy=$('#copy'),feedback=$('#copy-status');
if(navigator.clipboard && window.isSecureContext){
  copy.hidden=false;
  copy.onclick=async()=>{
    try {
      await navigator.clipboard.writeText('kontakt@mecfs-connect.org');
      feedback.textContent='Adresse kopiert';
    }catch{
      feedback.textContent='Bitte markiere und kopiere die Adresse oben.';
    }
  };
}
welcome.addEventListener('close',()=>{
  feedback.textContent='';
  $('.mail-privacy').open=false;
});
const features=$$('[data-feature]');
const views={groups:'Öffentliche Gruppen',lena:'Ein fiktives Profil in Entdecken','screen4-light':'Gruppen in der normalen Ansicht','screen4-dark':'Gruppen in der dunklen Ansicht','screen4-quiet':'Gruppen in der reizarmen Ansicht',garden:'Der gemeinsame Garten'};
function setShot(name){
  $('#shot').src='assets/'+name+'.webp';
  $('#shot').alt=views[name];
  $$('[data-style]').forEach(b=>b.setAttribute('aria-pressed',String('screen4-'+b.dataset.style===name)));
}
features.forEach(b=>{
  const text=b.nextElementSibling;
  text.id='info-'+b.dataset.feature;
  b.setAttribute('aria-controls',text.id);
  b.addEventListener('click',()=>{
    features.forEach(other=>{
      other.setAttribute('aria-expanded',String(other===b));
      other.nextElementSibling.hidden=other!==b;
    });
    $('.swatches').hidden=b.dataset.feature!=='screen4-light';
    setShot(b.dataset.feature);
  });
});
$$('[data-style]').forEach(b=>b.onclick=()=>setShot('screen4-'+b.dataset.style));
