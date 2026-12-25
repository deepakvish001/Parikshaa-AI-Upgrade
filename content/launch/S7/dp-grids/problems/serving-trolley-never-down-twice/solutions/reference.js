const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function trolleyRoutes(n, m) {
  const mod = 1000000007;
  const across = new Array(m).fill(0);
  const down = new Array(m).fill(0);
  let total = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      down[c] = across[c];
      across[c] = c > 0 ? (across[c - 1] + down[c - 1]) % mod : 0;
      if (r === 0 && c === 0) across[0] = 1;
      total = (across[c] + down[c]) % mod;
    }
  }
  return total;
}

console.log(trolleyRoutes(data[0], data[1]));
