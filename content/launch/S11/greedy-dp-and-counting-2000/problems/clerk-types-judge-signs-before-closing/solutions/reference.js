const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestValue(T, a, b, v) {
  const key = (i) => (a[i] < b[i] ? a[i] : 1000 - b[i]);
  const order = a.map((_, i) => i).sort((i, j) => key(i) - key(j));
  const dp = [];
  for (let i = 0; i <= T; i++) dp.push(new Int32Array(T + 1).fill(-1));
  dp[0][0] = 0;
  let best = 0;
  for (const i of order) {
    for (let clerk = T - a[i] - b[i]; clerk >= 0; clerk--) {
      for (let judge = clerk; judge <= T; judge++) {
        if (dp[clerk][judge] < 0) continue;
        const typed = clerk + a[i];
        const sign = Math.max(judge, typed) + b[i];
        if (sign > T) continue;
        dp[typed][sign] = Math.max(dp[typed][sign], dp[clerk][judge] + v[i]);
        best = Math.max(best, dp[typed][sign]);
      }
    }
  }
  return best;
}

const n = data[0], T = data[1];
const a = [], b = [], v = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 3 * i]);
  b.push(data[3 + 3 * i]);
  v.push(data[4 + 3 * i]);
}
console.log(bestValue(T, a, b, v));
