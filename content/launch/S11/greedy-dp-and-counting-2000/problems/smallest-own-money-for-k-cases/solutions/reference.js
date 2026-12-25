const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestStart(k, f, g) {
  const n = f.length;
  const cases = f.map((fee, i) => [fee, g[i]]);
  cases.sort((a, b) => {
    const x = a[1] >= a[0] ? 0 : 1, y = b[1] >= b[0] ? 0 : 1;
    if (x !== y) return x - y;
    return x === 0 ? a[0] - b[0] : b[1] - a[1];
  });
  const dp = new Float64Array(k + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = n - 1; i >= 0; i--) {
    const [fee, back] = cases[i];
    for (let j = Math.min(k, n - i); j >= 1; j--) dp[j] = Math.min(dp[j], Math.max(fee, dp[j - 1] + fee - back));
  }
  return dp[k];
}

const n = data[0], k = data[1];
const f = [], g = [];
for (let i = 0; i < n; i++) {
  f.push(data[2 + 2 * i]);
  g.push(data[3 + 2 * i]);
}
console.log(String(smallestStart(k, f, g)));
