const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function mul(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b);
    b = mul(b, b);
    e = Math.floor(e / 2);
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

function countLoops(n, k) {
  let total = 0;
  for (let d = 1; d * d <= n; d++) {
    if (n % d !== 0) continue;
    const both = d * d === n ? [d] : [d, n / d];
    for (const ring of both) {
      let x = ring, y = k;
      while (y) [x, y] = [y, x % y];
      total = (total + mul(mul(phi(ring) % MOD, x % MOD), power(k % MOD, n / ring))) % MOD;
    }
  }
  return mul(total, power(mul(n % MOD, k % MOD), MOD - 2));
}

console.log(countLoops(data[0], data[1]));
