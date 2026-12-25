const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of different wheels modulo 1000000007.
function countWheels(n, k) {
  const M = 1000000007;
  if (k > n) return 0;
  // a * b mod M without leaving the exact range of a double
  const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
  const powMod = (base, e) => {
    let r = 1;
    base %= M;
    while (e > 0) {
      if (e % 2 === 1) r = mul(r, base);
      base = mul(base, base);
      e = Math.floor(e / 2);
    }
    return r;
  };
  const phi = (x) => {
    let result = x;
    for (let p = 2; p * p <= x; p++) {
      if (x % p === 0) {
        while (x % p === 0) x /= p;
        result -= result / p;
      }
    }
    if (x > 1) result -= result / x;
    return result;
  };
  const inv = [0, 1];
  for (let i = 2; i <= k; i++) inv[i] = M - mul(Math.floor(M / i), inv[M % i]);
  const choose = [1];
  for (let i = 1; i <= k; i++) choose[i] = mul(mul(choose[i - 1], k - i + 1), inv[i]);
  const divisors = [];
  for (let d = 1; d * d <= n; d++) {
    if (n % d === 0) {
      divisors.push(d);
      if (d !== n / d) divisors.push(n / d);
    }
  }
  let total = 0;
  for (const length of divisors) {
    let ring = 0;
    for (let j = 1; j <= k; j++) {
      const here = (powMod(j - 1, length) + (length % 2 === 1 ? M + 1 - j : j - 1)) % M;
      const term = mul(choose[j], here);
      ring = (ring + ((k - j) % 2 === 1 ? M - term : term)) % M;
    }
    total = (total + mul(phi(n / length), ring)) % M;
  }
  return mul(total, powMod(n, M - 2));
}

console.log(String(countWheels(data[0], data[1])));
