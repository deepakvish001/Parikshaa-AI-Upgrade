const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function biggestTeam(lo, hi) {
  const n = lo.length;
  const change = new Int32Array(n + 2);
  for (let i = 0; i < n; i++) {
    if (lo[i] <= n) {
      change[lo[i]]++;
      change[Math.min(hi[i], n) + 1]--;
    }
  }
  let willing = 0, best = 0;
  for (let k = 1; k <= n; k++) {
    willing += change[k];
    if (willing >= k) best = k;
  }
  return best;
}

const n = data[0];
const lo = new Array(n), hi = new Array(n);
for (let i = 0; i < n; i++) {
  lo[i] = data[1 + 2 * i];
  hi[i] = data[2 + 2 * i];
}
console.log(biggestTeam(lo, hi));
