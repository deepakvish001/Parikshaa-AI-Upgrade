const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;

function mul(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2) r = mul(r, b);
  return r;
}

function countQueues(a, b, c, d) {
  if (c + a - b < 0 || c + a - b > d) return 0;
  const n = a + b;
  const fact = new Int32Array(n + 1);
  const inv = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inv[n] = power(fact[n], M - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const period = d + 2;
  let total = 0;
  for (let j = a % period; j <= n; j += period)
    total = (total + mul(mul(fact[n], inv[j]), inv[n - j])) % M;
  for (let j = (((b - c - 1) % period) + period) % period; j <= n; j += period)
    total = (total - mul(mul(fact[n], inv[j]), inv[n - j]) + M) % M;
  return total;
}

console.log(countQueues(data[0], data[1], data[2], data[3]));
