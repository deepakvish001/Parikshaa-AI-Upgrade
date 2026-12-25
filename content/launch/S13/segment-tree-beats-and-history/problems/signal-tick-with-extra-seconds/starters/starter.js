const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each order is [1, l, r, x], [2, p, c] or [3, l, r, d]. Return the answers in order.
function commonTicks(n, cycle, orders) {
  // TODO: your code here
  return [];
}

const [n, k, q] = data;
const cycle = Array.from({ length: n }, (_, i) => data[3 + (i % k)]);
let at = 3 + k;
const orders = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 2 ? 3 : 4;
  orders.push(data.slice(at, at + size));
  at += size;
}
console.log(commonTicks(n, cycle, orders).join("\n"));
