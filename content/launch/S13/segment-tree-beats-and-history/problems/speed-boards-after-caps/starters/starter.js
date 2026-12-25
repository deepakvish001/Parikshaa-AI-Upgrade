const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each step is [1, l, r, x], [2, l, r, v] or [3, l, r]. Return the answers in order.
function speedBoards(n, limit, steps) {
  // TODO: your code here
  return [];
}

const [k, g, q] = data;
const n = k * g;
const limit = Array.from({ length: n }, (_, i) => data[3 + Math.floor(i / g)]);
let at = 3 + k;
const steps = [];
for (let i = 0; i < q; i++) {
  const size = data[at] === 3 ? 3 : 4;
  steps.push(data.slice(at, at + size));
  at += size;
}
console.log(speedBoards(n, limit, steps).join("\n"));
