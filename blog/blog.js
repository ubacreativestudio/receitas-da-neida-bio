
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('.reveal:not(.on)').forEach(el=>io.observe(el));
const search=document.getElementById('busca');
const chips=[...document.querySelectorAll('.chip')];
const cards=[...document.querySelectorAll('.card[data-cat]')];
const empty=document.getElementById('vazio');
let cat='todos';
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function filtrar(){
  const q=norm(search?search.value:'');
  let vis=0;
  cards.forEach(c=>{
    const okCat=cat==='todos'||c.dataset.cat===cat;
    const okQ=!q||norm(c.textContent).includes(q);
    const show=okCat&&okQ;
    c.style.display=show?'':'none';
    if(show){vis++;c.classList.add('on')}
  });
  if(empty)empty.classList.toggle('show',vis===0);
}
chips.forEach(ch=>ch.addEventListener('click',()=>{
  chips.forEach(x=>x.classList.remove('active'));ch.classList.add('active');cat=ch.dataset.filter;filtrar();
}));
if(search)search.addEventListener('input',filtrar);
