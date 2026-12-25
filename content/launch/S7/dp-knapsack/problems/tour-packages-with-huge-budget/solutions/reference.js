const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostStars(n, B, price, stars) {
  let top = 0;
  for (const s of stars) top += s;
  const low = new Array(top + 1).fill(Infinity);
  low[0] = 0;
  for (let i = 0; i < n; i++) {
    for (let total = top; total >= stars[i]; total--) {
      low[total] = Math.min(low[total], low[total - stars[i]] + price[i]);
    }
  }
  let best = 0;
  for (let t = 0; t <= top; t++) if (low[t] <= B) best = t;
  return best;
}

const n = data[0], B = data[1];
const price = [], stars = [];
for (let i = 0; i < n; i++) {
  price.push(data[2 + 2 * i]);
  stars.push(data[3 + 2 * i]);
}
console.log(mostStars(n, B, price, stars));
