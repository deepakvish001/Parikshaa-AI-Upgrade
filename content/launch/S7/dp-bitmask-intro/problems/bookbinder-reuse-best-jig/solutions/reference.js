const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fastestBinding(n, take, save) {
  const INF = 1000000000;
  const dp = new Int32Array(1 << n).fill(INF);
  dp[0] = 0;
  for (let mask = 0; mask + 1 < 1 << n; mask++) {
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      let best = 0;
      for (let j = 0; j < n; j++) if ((mask >> j) & 1 && save[j][i] > best) best = save[j][i];
      const total = dp[mask] + take[i] - best;
      if (total < dp[mask | (1 << i)]) dp[mask | (1 << i)] = total;
    }
  }
  return dp[(1 << n) - 1];
}

const n = d[0];
const take = d.slice(1, 1 + n);
const save = [];
for (let j = 0; j < n; j++) save.push(d.slice(1 + n + j * n, 1 + n + (j + 1) * n));
console.log(fastestBinding(n, take, save));
