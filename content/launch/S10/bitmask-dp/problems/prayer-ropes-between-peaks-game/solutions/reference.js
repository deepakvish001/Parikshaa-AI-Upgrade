const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// value[i] is for peak i + 1, ropes holds pairs [u, v]. Return the margin.
function bestMargin(value, ropes) {
  const m = ropes.length;
  const around = value.map(() => 0);
  ropes.forEach(([u, v], i) => {
    around[u - 1] |= 1 << i;
    around[v - 1] |= 1 << i;
  });
  const best = new Float64Array(1 << m);
  for (let mask = (1 << m) - 2; mask >= 0; mask--) {
    let top = -Infinity;
    for (let i = 0; i < m; i++) {
      if ((mask >> i) & 1) continue;
      const after = mask | (1 << i);
      const u = ropes[i][0] - 1;
      const v = ropes[i][1] - 1;
      let gain = 0;
      if ((after & around[u]) === around[u]) gain = value[u];
      if ((after & around[v]) === around[v]) gain += value[v];
      top = Math.max(top, gain ? gain + best[after] : -best[after]);
    }
    best[mask] = top;
  }
  return best[0];
}

const [n, m] = data;
const value = data.slice(2, 2 + n);
const ropes = [];
for (let i = 0; i < m; i++) ropes.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(bestMargin(value, ropes));
