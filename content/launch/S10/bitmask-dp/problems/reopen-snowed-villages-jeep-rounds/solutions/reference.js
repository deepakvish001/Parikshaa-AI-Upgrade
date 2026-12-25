const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds pairs [u, v], villages are 1..n. Return the smallest total.
function cheapestOpening(n, weight, roads) {
  const near = new Array(n).fill(0);
  for (const [u, v] of roads) {
    near[u - 1] |= 1 << (v - 1);
    near[v - 1] |= 1 << (u - 1);
  }
  const best = new Float64Array(1 << n);
  for (let mask = 1; mask < 1 << n; mask++) {
    let low = Infinity;
    let rest = mask;
    while (rest) {
      let group = rest & -rest;
      let todo = group;
      let total = 0;
      while (todo) {
        const i = 31 - Math.clz32(todo & -todo);
        todo &= todo - 1;
        total += weight[i];
        const fresh = near[i] & mask & ~group;
        group |= fresh;
        todo |= fresh;
      }
      rest &= ~group;
      for (let members = group; members; members &= members - 1) {
        const cost = best[mask ^ (members & -members)] + total;
        if (cost < low) low = cost;
      }
    }
    best[mask] = low;
  }
  return best[(1 << n) - 1];
}

const [n, m] = data;
const weight = data.slice(2, 2 + n);
const roads = [];
for (let k = 0; k < m; k++) roads.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(cheapestOpening(n, weight, roads));
