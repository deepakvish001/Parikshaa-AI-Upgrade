const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the index of the item with the lowest price.
// On a tie, return the index of the first such item.
function cheapestIndex(cart) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const cart = [];
for (let i = 0; i < n; i++) cart.push({ name: data[1 + 2 * i], price: Number(data[2 + 2 * i]) });
const b = cheapestIndex(cart);
process.stdout.write(cart[b].name + " " + cart[b].price + "\n");
