const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the pages of chapter i. Return the splits with non-decreasing volume sizes mod 1000000007.
function countSplits(p) {
  const mod = 1000000007;
  const n = p.length;
  const total = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) total[i + 1] = total[i] + p[i];
  const dp = Array.from({ length: n }, () => new Int32Array(n + 1));
  for (let i = 1; i <= n; i++) dp[0][i] = 1;
  for (let j = 1; j < n; j++) {
    let start = j;
    let run = 0;
    for (let i = j + 1; i <= n; i++) {
      const limit = 2 * total[j] - total[i];
      while (start > 0 && total[start - 1] >= limit) {
        start--;
        run = (run + dp[start][j]) % mod;
      }
      dp[j][i] = run;
    }
  }
  let answer = 0;
  for (let j = 0; j < n; j++) answer = (answer + dp[j][n]) % mod;
  return answer;
}

console.log(countSplits(data.slice(1)));
