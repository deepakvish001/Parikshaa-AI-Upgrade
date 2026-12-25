const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function calmestTable(n, q) {
  const INF = 2000000000;
  const size = 1 << n;
  const dp = new Int32Array(size * n).fill(INF);
  dp[n] = 0;
  for (let mask = 1; mask < size; mask += 2) {
    for (let last = 0; last < n; last++) {
      const here = dp[mask * n + last];
      if (here === INF) continue;
      for (let j = 0; j < n; j++) {
        if ((mask >> j) & 1) continue;
        const at = (mask | (1 << j)) * n + j;
        const worst = here > q[last][j] ? here : q[last][j];
        if (worst < dp[at]) dp[at] = worst;
      }
    }
  }
  let best = INF;
  for (let last = 1; last < n; last++) best = Math.min(best, Math.max(dp[(size - 1) * n + last], q[last][0]));
  return best;
}

const n = d[0];
const q = [];
for (let i = 0; i < n; i++) q.push(d.slice(1 + i * n, 1 + (i + 1) * n));
console.log(calmestTable(n, q));
