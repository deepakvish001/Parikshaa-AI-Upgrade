const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lastArrival(n, a, b) {
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => b[y] - b[x]);
  const reach = new Array(n);
  const after = new Array(n + 1).fill(0);
  let clock = 0;
  for (let j = 0; j < n; j++) {
    clock += a[order[j]];
    reach[j] = clock + b[order[j]];
  }
  for (let j = n - 1; j >= 0; j--) after[j] = Math.max(after[j + 1], reach[j]);
  let best = Infinity;
  let before = 0;
  for (let j = 0; j < n; j++) {
    best = Math.min(best, Math.max(clock, before, after[j + 1] - a[order[j]]));
    before = Math.max(before, reach[j]);
  }
  return best;
}

const n = data[0];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(String(lastArrival(n, a, b)));
