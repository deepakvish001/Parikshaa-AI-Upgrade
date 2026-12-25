const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
    e >>= 1;
  }
  return r;
}

function phi(x) {
  let result = x;
  for (let p = 2; p * p <= x; p++) {
    if (x % p === 0) {
      while (x % p === 0) x /= p;
      result -= result / p;
    }
  }
  if (x > 1) result -= result / x;
  return result;
}

function countPatterns(n, h) {
  if (n % 2) return 0;
  const fact = new Int32Array(n + 1);
  const inv = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inv[n] = power(fact[n], MOD - 2);
  for (let i = n; i >= 1; i--) inv[i - 1] = mul(inv[i], i);
  let total = 0;
  for (let size = 2; size <= n; size += 2) {
    if (n % size) continue;
    let inside = 0;
    for (let side = 0; side < 2; side++) {
      const period = h + 2 - side;
      let part = 0;
      for (let j = (size / 2) % period; j <= size; j += period) part = (part + mul(inv[j], inv[size - j])) % MOD;
      const weighted = mul(part, period);
      inside = (inside + (side ? MOD - weighted : weighted)) % MOD;
    }
    total = (total + mul(mul(phi(n / size), fact[size]), inside)) % MOD;
  }
  return mul(total, power(n, MOD - 2));
}

console.log(countPatterns(data[0], data[1]));
