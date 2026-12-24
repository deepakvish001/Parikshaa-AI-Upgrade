const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestKit(k, price, covers) {
  const INF = 1000000000;
  const dp = new Int32Array(1 << k).fill(INF);
  dp[0] = 0;
  for (let mask = 0; mask < 1 << k; mask++) {
    if (dp[mask] === INF) continue;
    for (let i = 0; i < price.length; i++) {
      const nxt = mask | covers[i];
      if (dp[mask] + price[i] < dp[nxt]) dp[nxt] = dp[mask] + price[i];
    }
  }
  return dp[(1 << k) - 1] < INF ? dp[(1 << k) - 1] : -1;
}

const k = d[0], m = d[1];
let at = 2;
const price = [], covers = [];
for (let i = 0; i < m; i++) {
  price.push(d[at]);
  const c = d[at + 1];
  let mask = 0;
  for (let j = 0; j < c; j++) mask |= 1 << (d[at + 2 + j] - 1);
  covers.push(mask);
  at += 2 + c;
}
console.log(cheapestKit(k, price, covers));
