
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
const lightbox=document.getElementById('lightbox');
if(lightbox){
 const img=lightbox.querySelector('img'),caption=lightbox.querySelector('p');
 document.querySelectorAll('.project-image').forEach(el=>el.addEventListener('click',()=>{img.src=el.src;img.alt=el.alt;caption.textContent=el.dataset.caption||el.alt;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}));
 const close=()=>{lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');img.src='';};
 lightbox.querySelector('.lightbox-close').addEventListener('click',close);
 lightbox.addEventListener('click',e=>{if(e.target===lightbox)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
}
