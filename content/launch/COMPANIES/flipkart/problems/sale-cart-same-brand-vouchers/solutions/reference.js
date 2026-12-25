const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Unit i has brand[i] and price[i]. Return the smallest amount to pay.
function cartTotal(n, k, c, brand, price) {
  const groups = new Map();
  let total = 0;
  for (let i = 0; i < n; i++) {
    if (!groups.has(brand[i])) groups.set(brand[i], []);
    groups.get(brand[i]).push(price[i]);
    total += price[i];
  }
  const savings = [];
  for (const prices of groups.values()) {
    prices.sort((a, b) => b - a);
    for (let at = k - 1; at < prices.length; at += k) savings.push(prices[at]);
  }
  savings.sort((a, b) => b - a);
  for (let i = 0; i < savings.length && i < c; i++) total -= savings[i];
  return total;
}

const [n, k, c] = data;
const brand = [], price = [];
for (let i = 0; i < n; i++) {
  brand.push(data[3 + 2 * i]);
  price.push(data[4 + 2 * i]);
}
console.log(String(cartTotal(n, k, c, brand, price)));
