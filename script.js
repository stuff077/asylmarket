const products=[
  {name:'Помидоры',category:'Овощи и фрукты',price:890,emoji:'🍅'},
  {name:'Яблоки',category:'Овощи и фрукты',price:750,emoji:'🍎'},
  {name:'Свежий хлеб',category:'Выпечка',price:350,emoji:'🥖'},
  {name:'Молоко',category:'Молочное',price:520,emoji:'🥛'},
  {name:'Куриное филе',category:'Мясо и птица',price:1890,emoji:'🍗'},
  {name:'Натуральный сок',category:'Напитки',price:690,emoji:'🧃'}
];
const categories=['Все',...new Set(products.map(p=>p.category))];let active='Все',cart=0;
const list=document.querySelector('#products'),empty=document.querySelector('#empty'),search=document.querySelector('#search');
document.querySelector('#categories').innerHTML=categories.map((c,i)=>`<button class="category ${i?'':'active'}">${c}</button>`).join('');
function render(){const q=search.value.toLowerCase();const shown=products.filter(p=>(active==='Все'||p.category===active)&&p.name.toLowerCase().includes(q));list.innerHTML=shown.map(p=>`<article class="product"><div class="emoji">${p.emoji}</div><small>${p.category}</small><h3>${p.name}</h3><p><strong>${p.price.toLocaleString('ru-RU')} ₸</strong></p><button data-add>В корзину</button></article>`).join('');empty.hidden=shown.length>0}
document.querySelector('#categories').addEventListener('click',e=>{if(!e.target.matches('button'))return;active=e.target.textContent;document.querySelectorAll('.category').forEach(b=>b.classList.toggle('active',b===e.target));render()});
search.addEventListener('input',render);list.addEventListener('click',e=>{if(e.target.matches('[data-add]'))document.querySelector('#cart-count').textContent=++cart});render();
