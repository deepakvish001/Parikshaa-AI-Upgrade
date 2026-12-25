const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

function countDays(s, a, b, k) {
  const end = s + a - k * b;
  if (end < 0) return 0;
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
  let good = mul(mul(fact[n], inv[a]), inv[b]);
  for (let j = 0; j <= b && end + 1 + j * k <= a; j++) {
    const length = end + 1 + j * (k + 1);
    const first = mul(mul(mul(end + 1, fact[length - 1]), inv[j]), inv[length - j]);
    const rest = mul(mul(fact[n - length], inv[b - j]), inv[n - length - b + j]);
    good = (good - mul(first, rest) + MOD) % MOD;
  }
  return good;
}

console.log(countDays(data[0], data[1], data[2], data[3]));
