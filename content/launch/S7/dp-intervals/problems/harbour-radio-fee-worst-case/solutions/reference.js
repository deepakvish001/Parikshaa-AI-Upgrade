const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function worstFee(f) {
  const n = f.length;
  const cost = Array.from({ length: n + 2 }, () => new Int32Array(n + 2));
  for (let i = n; i >= 1; i--) {
    for (let j = i; j <= n; j++) {
      let low = 2e9;
      for (let k = i; k <= j; k++) low = Math.min(low, f[k - 1] + Math.max(cost[i][k - 1], cost[k + 1][j]));
      cost[i][j] = low;
    }
  }
  return cost[1][n];
}

console.log(worstFee(data.slice(1)));
