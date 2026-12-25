const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastEffort(a) {
  const n = a.length;
  const m = 2 * n - 1;
  const pre = [0];
  for (let i = 0; i < m; i++) pre.push(pre[i] + a[i % n]);
  const dp = Array.from({ length: m }, () => new Int32Array(m));
  for (let length = 2; length <= n; length++) {
    for (let i = 0; i + length <= m; i++) {
      const j = i + length - 1;
      let low = 2e9;
      for (let k = i; k < j; k++) low = Math.min(low, dp[i][k] + dp[k + 1][j] + Math.abs(2 * pre[k + 1] - pre[i] - pre[j + 1]));
      dp[i][j] = low;
    }
  }
  let answer = 2e9;
  for (let i = 0; i < n; i++) answer = Math.min(answer, dp[i][i + n - 1]);
  return answer;
}

console.log(leastEffort(data.slice(1)));
