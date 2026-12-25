const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the sum of the largest free run over all choices, modulo 1000000007.
function gapTotal(n, k) {
  const mod = 1000000007;
  const times = (x, y) => (((x * (y >>> 16)) % mod) * 65536 + x * (y & 65535)) % mod;
  const fact = new Array(n + 2).fill(1);
  const inv = new Array(n + 2).fill(1);
  for (let i = 1; i <= n + 1; i++) fact[i] = times(fact[i - 1], i);
  let base = fact[n + 1];
  for (let e = mod - 2; e > 0; e >>= 1) {
    if (e & 1) inv[n + 1] = times(inv[n + 1], base);
    base = times(base, base);
  }
  for (let i = n + 1; i > 0; i--) inv[i - 1] = times(inv[i], i);
  const spare = n - k;
  const every = times(times(fact[n], inv[k]), inv[spare]);
  let total = 0;
  for (let limit = 0; limit < spare; limit++) {
    let fit = 0;
    for (let j = 0; j <= k + 1; j++) {
      const rest = spare - j * (limit + 1);
      if (rest < 0) break;
      const ways = times(times(fact[k + 1], inv[j]), inv[k + 1 - j]);
      const term = times(times(times(ways, fact[rest + k]), inv[rest]), inv[k]);
      fit = (fit + (j & 1 ? mod - term : term)) % mod;
    }
    total = (total + every - fit + mod) % mod;
  }
  return total;
}

console.log(gapTotal(data[0], data[1]));
