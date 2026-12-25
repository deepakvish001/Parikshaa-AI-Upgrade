const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes: pairs [a, b] with hamlets 1..n; yard[v - 1][k] is the price list of hamlet v.
function cheapestYards(n, lanes, yard) {
  const near = new Array(n).fill(0);
  for (const [a, b] of lanes) {
    near[a - 1] |= 1 << (b - 1);
    near[b - 1] |= 1 << (a - 1);
  }
  const size = 1 << n;
  const pop = new Int32Array(size);
  for (let mask = 1; mask < size; mask++) pop[mask] = pop[mask >> 1] + (mask & 1);
  const best = new Array(size).fill(Infinity);
  best[0] = 0;
  for (let mask = 0; mask < size - 1; mask++) {
    for (let v = 0; v < n; v++) {
      if (mask >> v & 1) continue;
      const total = best[mask] + yard[v][pop[near[v] & mask]];
      if (total < best[mask | (1 << v)]) best[mask | (1 << v)] = total;
    }
  }
  return best[size - 1];
}

const n = data[0];
const m = data[1];
const lanes = [];
const deg = new Array(n).fill(0);
for (let i = 0; i < m; i++) {
  const a = data[2 + 2 * i];
  const b = data[3 + 2 * i];
  lanes.push([a, b]);
  deg[a - 1]++;
  deg[b - 1]++;
}
let at = 2 + 2 * m;
const yard = [];
for (let v = 0; v < n; v++) {
  yard.push(data.slice(at, at + deg[v] + 1));
  at += deg[v] + 1;
}
console.log(cheapestYards(n, lanes, yard));
