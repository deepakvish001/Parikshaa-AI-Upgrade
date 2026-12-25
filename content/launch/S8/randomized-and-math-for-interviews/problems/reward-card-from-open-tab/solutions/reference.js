const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Each order is [l, r, d] with d a BigInt. Return the card number (or -1) for every order.
function pickCards(weights, orders) {
  const total = [0];
  for (const w of weights) total.push(total[total.length - 1] + w);
  return orders.map(([l, r, d]) => {
    const size = total[r] - total[l - 1];
    if (size === 0) return -1;
    const position = total[l - 1] + Number(d % BigInt(size));
    let lo = l;
    let hi = r;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (total[mid] > position) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  });
}

const n = Number(data[0]);
const q = Number(data[1]);
const weights = data.slice(2, 2 + n).map(Number);
const orders = [];
for (let i = 0; i < q; i++) {
  const at = 2 + n + 3 * i;
  orders.push([Number(data[at]), Number(data[at + 1]), BigInt(data[at + 2])]);
}
console.log(pickCards(weights, orders).join("\n"));
