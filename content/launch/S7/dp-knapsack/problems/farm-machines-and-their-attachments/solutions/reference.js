const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestGain(n, m, B, mcost, mgain, owner, acost, again) {
  const parts = Array.from({ length: n }, () => []);
  for (let k = 0; k < m; k++) parts[owner[k] - 1].push(k);
  const best = new Int32Array(B + 1);
  for (let j = 0; j < n; j++) {
    const base = mcost[j];
    if (base > B) continue;
    const take = best.slice(0, B - base + 1).map((x) => x + mgain[j]);
    for (const k of parts[j]) {
      for (let c = take.length - 1; c >= acost[k]; c--) take[c] = Math.max(take[c], take[c - acost[k]] + again[k]);
    }
    for (let c = base; c <= B; c++) best[c] = Math.max(best[c], take[c - base]);
  }
  return best[B];
}

const n = data[0], m = data[1], B = data[2];
const mcost = [], mgain = [], owner = [], acost = [], again = [];
for (let j = 0; j < n; j++) {
  mcost.push(data[3 + 2 * j]);
  mgain.push(data[4 + 2 * j]);
}
for (let k = 0; k < m; k++) {
  const at = 3 + 2 * n + 3 * k;
  owner.push(data[at]);
  acost.push(data[at + 1]);
  again.push(data[at + 2]);
}
console.log(bestGain(n, m, B, mcost, mgain, owner, acost, again));
