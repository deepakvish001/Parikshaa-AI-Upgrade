const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

function peakTotal(a, b) {
  const n = a + b;
  const fact = new Int32Array(n + 1);
  const inv = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[n], e = MOD - 2, r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, base);
    base = mul(base, base);
    e >>= 1;
  }
  inv[n] = r;
  for (let i = n; i >= 1; i--) inv[i - 1] = mul(inv[i], i);
  let total = 0;
  for (let h = 1; h <= a; h++) {
    const ups = Math.max(a, b + h);
    total = (total + mul(mul(fact[n], inv[ups]), inv[n - ups])) % MOD;
  }
  return total;
}

console.log(peakTotal(data[0], data[1]));
