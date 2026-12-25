const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// each contract is [p, mask]: bit i of mask means kind i is needed
function minLoss(t, contracts) {
  const n = t.length;
  const full = 1 << n;
  const ready = new Float64Array(full);
  const best = new Float64Array(full).fill(Infinity);
  for (const [p, need] of contracts) ready[need] += p;
  for (let i = 0; i < n; i++)
    for (let mask = 0; mask < full; mask++) if ((mask >> i) & 1) ready[mask] += ready[mask ^ (1 << i)];
  best[0] = 0;
  for (let mask = 0; mask + 1 < full; mask++) {
    const here = best[mask];
    const rate = ready[full - 1] - ready[mask];
    for (let i = 0; i < n; i++)
      if (!((mask >> i) & 1)) best[mask | (1 << i)] = Math.min(best[mask | (1 << i)], here + t[i] * rate);
  }
  return best[full - 1];
}

const n = Number(data[0]);
const m = Number(data[1]);
const t = data.slice(2, 2 + n).map(Number);
const contracts = [];
for (let j = 0; j < m; j++) {
  const need = parseInt([...data[3 + n + 2 * j]].reverse().join(""), 2);
  contracts.push([Number(data[2 + n + 2 * j]), need]);
}
console.log(String(minLoss(t, contracts)));
