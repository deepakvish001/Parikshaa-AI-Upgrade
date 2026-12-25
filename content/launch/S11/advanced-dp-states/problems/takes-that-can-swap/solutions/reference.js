const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countFilms(m, length, shared) {
  const MOD = 1000000007;
  const open = [];
  for (let c = 0; c < m; c++) open.push(((1 << m) - 1) ^ (1 << c));
  for (const [u, v] of shared) {
    open[u - 1] &= ~(1 << (v - 1));
    open[v - 1] &= ~(1 << (u - 1));
  }
  let dp = new Int32Array(1 << m);
  let nx = new Int32Array(1 << m);
  dp[0] = 1;
  for (let step = 0; step < length; step++) {
    nx.fill(0);
    for (let banned = 0; banned < 1 << m; banned++) {
      if (!dp[banned]) continue;
      for (let c = 0; c < m; c++) {
        if ((banned >> c) & 1) continue;
        const after = (banned | ((1 << c) - 1)) & open[c];
        nx[after] = (nx[after] + dp[banned]) % MOD;
      }
    }
    [dp, nx] = [nx, dp];
  }
  let total = 0;
  for (const x of dp) total = (total + x) % MOD;
  return total;
}

const shared = [];
for (let i = 0; i < data[2]; i++) shared.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(countFilms(data[0], data[1], shared));
