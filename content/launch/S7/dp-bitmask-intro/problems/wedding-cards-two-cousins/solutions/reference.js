const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function laterReturn(n, t) {
  const INF = 1000000000;
  const size = 1 << n;
  const dp = new Int32Array(size * n).fill(INF);
  const trip = new Int32Array(size);
  for (let i = 0; i < n; i++) dp[(1 << i) * n + i] = t[0][i + 1];
  for (let mask = 1; mask < size; mask++) {
    let best = INF;
    for (let last = 0; last < n; last++) {
      const here = dp[mask * n + last];
      if (here === INF) continue;
      if (here + t[last + 1][0] < best) best = here + t[last + 1][0];
      for (let j = 0; j < n; j++) {
        if ((mask >> j) & 1) continue;
        const at = (mask | (1 << j)) * n + j;
        if (here + t[last + 1][j + 1] < dp[at]) dp[at] = here + t[last + 1][j + 1];
      }
    }
    trip[mask] = best;
  }
  let answer = INF;
  for (let m = 0; m < size; m++) answer = Math.min(answer, Math.max(trip[m], trip[size - 1 - m]));
  return answer;
}

const n = d[0];
const t = [];
for (let i = 0; i <= n; i++) t.push(d.slice(1 + i * (n + 1), 1 + (i + 1) * (n + 1)));
console.log(laterReturn(n, t));
