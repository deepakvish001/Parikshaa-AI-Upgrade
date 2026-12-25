const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total cost to get one sack, or -1.
function leastCost(k, sacks) {
  const n = sacks.length;
  if ((n - 1) % (k - 1) !== 0) return -1;
  const upto = [0];
  for (const x of sacks) upto.push(upto[upto.length - 1] + x);
  const dp = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len <= n; i++) {
      const j = i + len - 1;
      let best = Infinity;
      for (let m = i; m < j; m += k - 1) {
        const cost = dp[i][m] + dp[m + 1][j];
        if (cost < best) best = cost;
      }
      if ((len - 1) % (k - 1) === 0) best += upto[j + 1] - upto[i];
      dp[i][j] = best;
    }
  }
  return dp[0][n - 1];
}

console.log(String(leastCost(data[1], data.slice(2))));
