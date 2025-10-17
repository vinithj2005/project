const products = [];

for (let i = 1; i <= 30; i++) {
  products.push({
    id: i,
    title: `Product ${i}`,
    price: (Math.random() * 100 + 10).toFixed(2),
    image: `https://via.placeholder.com/300x200.png?text=Product+${i}`
  });
}

const productList = document.getElementById('product-list');

products.forEach(product => {
  const card = document.createElement('div');
  card.classList.add('product-card');

  card.innerHTML = `
    <img src="${product.image}" alt="${product.title}">
    <h3 class="product-title">${product.title}</h3>
    <p class="product-price">$${product.price}</p>
    <button class="add-to-cart">Add to Cart</button>
  `;

  productList.appendChild(card);
});
