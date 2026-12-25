const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// panel j has weight[j] and is needed by the checks in checks[j] (numbered from 1).
function openCost(d, weight, checks) {
  const n = d.length;
  const size = 1 << n;
  const full = size - 1;
  const inside = new Float64Array(size);
  const best = new Float64Array(size);
  for (let j = 0; j < weight.length; j++) {
    let mask = 0;
    for (const x of checks[j]) mask |= 1 << (x - 1);
    inside[mask] += weight[j];
  }
  for (let b = 0; b < n; b++) {
    for (let mask = 0; mask < size; mask++) {
      if ((mask >> b) & 1) inside[mask] += inside[mask ^ (1 << b)];
    }
  }
  for (let mask = 1; mask < size; mask++) {
    const outside = inside[full] - inside[full ^ mask];
    let low = Infinity;
    for (let j = 0; j < n; j++) {
      if (!((mask >> j) & 1)) continue;
      const rest = mask ^ (1 << j);
      low = Math.min(low, best[rest] + d[j] * (outside - inside[rest]));
    }
    best[mask] = low;
  }
  return best[full];
}

let at = 0;
const n = data[at++];
const m = data[at++];
const d = data.slice(at, at + n);
at += n;
const weight = [];
const checks = [];
for (let j = 0; j < m; j++) {
  weight.push(data[at++]);
  const k = data[at++];
  checks.push(data.slice(at, at + k));
  at += k;
}
console.log(openCost(d, weight, checks));
