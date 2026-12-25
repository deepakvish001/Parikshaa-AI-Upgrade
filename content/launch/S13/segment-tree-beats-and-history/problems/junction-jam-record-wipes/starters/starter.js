const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each event is [1, l, r, v], [2, l, r] or [3, l, r]. Return the answers in order.
function jamRecords(n, score, events) {
  // TODO: your code here
  return [];
}

const [n, k, q] = data;
const score = Array.from({ length: n }, (_, i) => data[3 + (i % k)]);
let at = 3 + k;
const events = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 1 ? 4 : 3;
  events.push(data.slice(at, at + size));
  at += size;
}
console.log(jamRecords(n, score, events).join("\n"));
