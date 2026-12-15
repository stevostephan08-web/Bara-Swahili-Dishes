
function toggleMenu(){document.getElementById("navlinks")?.classList.toggle("show")}
function closeMenu(){document.getElementById("navlinks")?.classList.remove("show")}
document.querySelectorAll(".navlinks a").forEach(a=>a.addEventListener("click",closeMenu));
document.querySelectorAll(".year").forEach(e=>e.textContent=new Date().getFullYear());

const menuItems=[
["Plain Eggs","2 fresh farm eggs prepared to your preference.",270,"breakfast"],
["White Coffee","Freshly brewed local coffee served with hot milk.",330,"drinks"],
["Kahawa Chungu","Concentrated black coffee traditionally brewed with spices.",400,"drinks"],
["Hot Chocolate","Rich, creamy cocoa served piping hot.",400,"drinks"],
["Spanish Omelette","Pan-fried eggs with tomatoes, capsicum, onions and coriander.",400,"breakfast"],
["Tea Masala","Kenyan tea brewed with aromatic spices.",330,"drinks"],
["Bara Chai","House-brewed Kenyan spiced tea.",270,"drinks"],
["Sour Porridge (Uji)","Fermented porridge enriched with minerals, fibre and vitamins.",270,"breakfast"],
["Specialty Teas And Milk","Select your preferred specialty tea or hot milk brew.",270,"drinks"],
["Black Coffee","Aromatic brewed coffee made from local ground coffee beans.",270,"drinks"],
["Bara Breakfast Combo","Mahamri, mbaazi ya nazi, sweet kaimati, eggs and hot tea or coffee.",800,"breakfast"],
["Chai Dawa","Brewed spices traditionally enjoyed as a soothing drink.",270,"drinks"],
["Ice Cream Scoop","Chilled creamy ice cream dessert scoop.",530,"dessert"],
["Kachumbari Salad","Fresh diced tomato, red onion, chili and coriander salad.",130,"food"],
["Chips (Fries)","Freshly fried golden potato fries.",330,"food"],
["Ugali","Traditional dense cornmeal ugali block.",130,"food"],
["Chapati","Soft and layered griddled white flatbread.",70,"food"],
["Fried Rice","Sautéed rice with vegetables and light spices.",270,"food"],
["Steamed Greens","Seasonal leafy greens and mixed vegetables.",330,"food"],
["Chips Masala","Golden potato chips tossed in spicy masala garlic sauce.",400,"food"],
["Coconut Rice","Fragrant white rice cooked in fresh coconut milk.",330,"food"],
["Steamed Vegetables","Seasonal leafy greens and mixed vegetables.",330,"food"],
["Tafi","Grilled or fried snapper fish, prepared with local spices.",750,"fish"],
["Changu (Red Snapper)","Grilled or fried red snapper fish, seasoned to perfection.",750,"fish"],
["Lamu Fish","Fish served with your choice of plain accompaniment, ugali, chapati or rice.",750,"fish"],
["Mahamri","Golden-brown, slightly sweet East African fried bread.",50,"snacks"],
["Samosa","Triangular pastry filled with spiced potatoes, peas and herbs.",80,"snacks"],
["Viazi Karai (5 pieces)","Crispy potato slices coated in seasoned gram flour.",120,"snacks"],
["Kaimati (5 pieces)","A sweet Swahili-style bite, served as a portion of five.",120,"snacks"],
["Omelette","Egg omelette prepared with available ingredients.",220,"snacks"],
["Half Keki","Half portion of a traditional Swahili cake.",50,"snacks"],
["Mshikaki","East African-style skewered and grilled meat.",100,"snacks"],
["Mitai (5 pieces)","Sweet Swahili-style treats, served as a portion of five.",120,"snacks"],
["Kebab","Marinated meat kebab, grilled for a savoury snack.",80,"snacks"],
["Katlesi","Deep-fried meat or vegetable patties.",100,"snacks"],
["Veggie Bhajia (5 pieces)","Crispy gram-flour vegetable fritters.",120,"snacks"],
["Pilau","A fragrant rice dish prepared with aromatic spices.",420,"meals"],
["Maharagwe Ya Nazi","Beans prepared with coconut, served plain or with chapati.",250,"meals"],
["Mbaazi Nazi","Pigeon peas prepared in coconut sauce.",250,"meals"],
["Bhajia","Crispy and flavourful gram-flour fritters.",300,"meals"],
["Chicken Tikka Quarter","A quarter portion of chicken tikka.",450,"meals"],
["Shawarma","A savoury wrap with grilled meat, vegetables and sauce.",420,"meals"],
["Chicken Curry","Chicken cooked with spices, onions, tomatoes and curry sauce.",500,"meals"],
["Arosto","Fried goat meat.",450,"meals"],
["Biryani","Fragrant spiced rice served with meat and vegetables.",520,"meals"],
["Tamarind Juice","Refreshing, tangy juice made from tamarind.",300,"cold"],
["Pineapple and Mint Juice","Refreshing pineapple juice blended with mint.",300,"cold"],
["Mango Juice","Sweet and aromatic juice made from ripe mangoes.",300,"cold"],
["Passion Juice","Tangy passion fruit juice.",350,"cold"],
["Smoothies","Blended fruit and/or vegetable drinks.",350,"cold"],
["Milkshakes","Creamy milkshakes.",350,"cold"],
["Normal Tea","Classic brewed tea served with milk and sugar.",150,"hot"],
["Porridge","A warm, comforting grain-based breakfast drink.",150,"hot"],
["Lemon Tea","Refreshing tea infused with lemon.",200,"hot"],
["Cinnamon Tea","Tea infused with warm cinnamon flavour.",250,"hot"],
["Cardamom Tea","Aromatic tea infused with cardamom.",250,"hot"],
["Hot Milk","A warm cup of milk.",150,"hot"]
];
let cart=[];
function renderMenu(category="all"){
 const grid=document.getElementById("menuGrid"); if(!grid)return;
 grid.innerHTML="";
 menuItems.forEach((item,index)=>{
  if(category!=="all"&&item[3]!==category)return;
  grid.innerHTML+=`<article class="menu-card"><h3>${item[0]}</h3><p>${item[1]}</p><div class="price">KSh ${item[2].toLocaleString()}</div><button class="btn" onclick="addItem(${index})">+ Add to Order</button></article>`;
 });
}
function filterMenu(category,button){
 document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
 button.classList.add("active");renderMenu(category);
}
function addItem(index){let found=cart.find(x=>x.index===index);if(found)found.qty++;else cart.push({index,qty:1});updateCart()}
function removeItem(index){cart.splice(index,1);updateCart()}
function updateCart(){
 const lines=document.getElementById("cartItems");if(!lines)return;
 let total=0;
 lines.innerHTML=cart.map((x,i)=>{let p=menuItems[x.index],sub=p[2]*x.qty;total+=sub;return `<div class="cart-line"><span>${p[0]} × ${x.qty}<br>KSh ${sub.toLocaleString()}</span><button onclick="removeItem(${i})">Remove</button></div>`}).join("")||"Your cart is empty.";
 document.getElementById("cartTotal").textContent="Total: KSh "+total.toLocaleString();
 const count=document.getElementById("cartCount");if(count)count.textContent=cart.reduce((s,x)=>s+x.qty,0);
}
function openCart(){document.getElementById("cartModal").style.display="flex";updateCart()}
function closeCart(){document.getElementById("cartModal").style.display="none"}
function checkout(){
 if(!cart.length)return alert("Please add items first.");
 const name=document.getElementById("customerName").value.trim(),place=document.getElementById("customerLocation").value.trim();
 if(!name||!place)return alert("Please enter your name and pickup/delivery location.");
 const phone="254113822266";
 if(phone==="2547XXXXXXXX")return alert("The restaurant's verified WhatsApp number has not been added yet.");
 let total=0,msg=`Hello Bara Swahili Dishes!%0AName: ${encodeURIComponent(name)}%0APickup/delivery: ${encodeURIComponent(place)}%0A%0AMy order:%0A`;
 cart.forEach(x=>{let p=menuItems[x.index],sub=p[2]*x.qty;total+=sub;msg+=encodeURIComponent(p[0]+" x "+x.qty+" = KSh "+sub)+"%0A"});
 msg+=`%0ATotal: KSh ${total}%0AKindly confirm my order.`;
 window.open(`https://wa.me/${phone}?text=${msg}`,"_blank");
}
renderMenu();updateCart();
