const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each event is [1, t, l, r, x], [2, t, l, r, v] or [3, t, l, r]. Return the answers in order.
function carTotals(n, flow, events) {
  // TODO: your code here
  return [];
}

const [k, g, q] = data;
const n = k * g;
const flow = Array.from({ length: n }, (_, i) => data[3 + Math.floor(i / g)]);
let at = 3 + k;
const events = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 3 ? 4 : 5;
  events.push(data.slice(at, at + size));
  at += size;
}
console.log(carTotals(n, flow, events).join("\n"));
