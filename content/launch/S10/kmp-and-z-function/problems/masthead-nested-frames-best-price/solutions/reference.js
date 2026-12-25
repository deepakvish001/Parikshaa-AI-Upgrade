const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// v[L - 1] is the price of length L. Return the best total.
function bestPrice(s, v) {
  const n = s.length;
  const pi = new Int32Array(n + 1);
  const dp = new Array(n + 1).fill(0), best = new Array(n + 1).fill(0);
  let k = 0, j = 0;
  for (let i = 1; i <= n; i++) {
    const ch = s[i - 1];
    if (i > 1) {
      while (k > 0 && s[k] !== ch) k = pi[k];
      if (s[k] === ch) k++;
      pi[i] = k;
      while (j > 0 && s[j] !== ch) j = pi[j];
      if (s[j] === ch) j++;
      while (2 * j > i) j = pi[j];
    }
    dp[i] = v[i - 1] + best[j];
    best[i] = Math.max(dp[i], best[pi[i]]);
  }
  return dp[n];
}

console.log(String(bestPrice(data[0], data.slice(1).map(Number))));
