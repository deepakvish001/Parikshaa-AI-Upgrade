const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;
const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;

function power(x, e) {
  let out = 1;
  for (x %= MOD; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) out = mul(out, x);
    x = mul(x, x);
  }
  return out;
}
// Return the number of designs for n lanterns and k colours, modulo 1000000007.
function lanternRings(n, k) {
  const primes = [];
  let left = n;
  for (let p = 2; p * p <= left; p++) {
    if (left % p) continue;
    primes.push(p);
    while (left % p === 0) left /= p;
  }
  if (left > 1) primes.push(left);
  let total = 0;
  for (let i = 1; i * i <= n; i++) {
    if (n % i) continue;
    for (const d of new Set([i, n / i])) {
      let m = n / d;
      for (const q of primes) if (m % q === 0) m -= m / q;
      const fixedRings = (power(k - 1, d) + (d % 2 === 0 ? k - 1 : MOD - (k - 1))) % MOD;
      total = (total + mul(m, fixedRings)) % MOD;
    }
  }
  if (n % 2 === 0) total = (total + mul(mul(n / 2, k), power(k - 1, n / 2))) % MOD;
  return mul(total, power((2 * n) % MOD, MOD - 2));
}

for (let c = 0; c < data[0]; c++) console.log(lanternRings(data[1 + 2 * c], data[2 + 2 * c]));
