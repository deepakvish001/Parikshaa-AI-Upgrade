const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestTimetable(n, score, before) {
  const dp = new Int32Array(1 << n).fill(-1);
  dp[0] = 0;
  for (let mask = 0; mask + 1 < 1 << n; mask++) {
    if (dp[mask] < 0) continue;
    let day = 0;
    for (let x = mask; x; x &= x - 1) day++;
    for (let p = 0; p < n; p++) {
      if ((mask >> p) & 1 || (before[p] & mask) !== before[p]) continue;
      const total = dp[mask] + score[p][day];
      if (total > dp[mask | (1 << p)]) dp[mask | (1 << p)] = total;
    }
  }
  return dp[(1 << n) - 1];
}

const n = d[0], m = d[1];
const score = [];
for (let i = 0; i < n; i++) score.push(d.slice(2 + i * n, 2 + (i + 1) * n));
const before = new Array(n).fill(0);
for (let i = 0, at = 2 + n * n; i < m; i++, at += 2) before[d[at + 1] - 1] |= 1 << (d[at] - 1);
console.log(bestTimetable(n, score, before));
