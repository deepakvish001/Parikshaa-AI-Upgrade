const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Keep the index of the cheapest record. Strict < keeps the first one on a tie.
function cheapestIndex(cart) {
  let best = 0;
  for (let i = 1; i < cart.length; i++) {
    if (cart[i].price < cart[best].price) best = i;
  }
  return best;
}

const n = Number(data[0]);
const cart = [];
for (let i = 0; i < n; i++) cart.push({ name: data[1 + 2 * i], price: Number(data[2 + 2 * i]) });
const b = cheapestIndex(cart);
process.stdout.write(cart[b].name + " " + cart[b].price + "\n");
