const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestWorkers(n, C, s, t, tool, rules) {
  const need = new Array(n).fill(0);
  for (const [x, y] of rules) need[y - 1] |= 1 << (x - 1);
  const full = (1 << n) - 1;
  const big = 1000000000;
  const dp = new Int32Array((full + 1) * 4).fill(big);
  for (let j = 0; j < n; j++) if (need[j] === 0) dp[(1 << j) * 4 + tool[j] - 1] = 10000 + t[j];
  for (let mask = 1; mask < full; mask++) {
    const base = mask * 4;
    for (let j = 0; j < n; j++) {
      if ((mask >> j) & 1 || (need[j] & mask) !== need[j]) continue;
      const kind = tool[j] - 1;
      let best = big;
      for (let k = 0; k < 4; k++) {
        const v = dp[base + k];
        if (v >= big) continue;
        const workers = Math.floor(v / 10000);
        const total = (v % 10000) + t[j] + (k !== kind ? s : 0);
        best = Math.min(best, total <= C ? workers * 10000 + total : (workers + 1) * 10000 + t[j]);
      }
      const at = (mask | (1 << j)) * 4 + kind;
      dp[at] = Math.min(dp[at], best);
    }
  }
  return Math.floor(Math.min(...dp.subarray(full * 4, full * 4 + 4)) / 10000);
}

const [n, m, C, s] = data;
const t = data.slice(4, 4 + n);
const tool = data.slice(4 + n, 4 + 2 * n);
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[4 + 2 * n + 2 * i], data[5 + 2 * n + 2 * i]]);
console.log(String(fewestWorkers(n, C, s, t, tool, rules)));
