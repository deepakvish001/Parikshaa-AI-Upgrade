const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// visitors is a list of [x, k]. Return the prize of each visitor.
function kthPrizes(coupons, visitors) {
  const size = 30 * coupons.length + 2;
  const child = new Int32Array(2 * size);
  const below = new Int32Array(size);
  let nodes = 1;
  for (const c of coupons) {
    let node = 1;
    for (let b = 29; b >= 0; b--) {
      const slot = 2 * node + ((c >> b) & 1);
      if (!child[slot]) child[slot] = ++nodes;
      node = child[slot];
      below[node]++;
    }
  }
  return visitors.map(([x, k]) => {
    let node = 1;
    let prize = 0;
    let left = k;
    for (let b = 29; b >= 0; b--) {
      const bit = (x >> b) & 1;
      const high = child[2 * node + (bit ^ 1)];
      if (below[high] >= left) {
        node = high;
        prize |= 1 << b;
      } else {
        left -= below[high];
        node = child[2 * node + bit];
      }
    }
    return prize;
  });
}

const n = data[0];
const visitors = [];
for (let i = 0; i < data[1]; i++) visitors.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(kthPrizes(data.slice(2, 2 + n), visitors).join("\n"));
