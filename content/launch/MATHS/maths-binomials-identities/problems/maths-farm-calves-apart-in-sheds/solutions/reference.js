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

function countSheds(n, k, d) {
  if (k > n) return 0;
  if (n < d) return k === n ? 1 : 0;
  const size = n - d + 1, groups = k - d + 1;
  if (groups <= 0) return 0;
  const fact = new Int32Array(groups + 1);
  const inv = new Int32Array(groups + 1);
  fact[0] = 1;
  for (let i = 1; i <= groups; i++) fact[i] = mul(fact[i - 1], i);
  inv[groups] = power(fact[groups], M - 2);
  for (let i = groups; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  let total = 0;
  for (let i = 0; i <= groups; i++) {
    const term = mul(mul(inv[i], inv[groups - i]), power(groups - i, size));
    total = (i % 2 ? total - term + M : total + term) % M;
  }
  return total;
}

console.log(countSheds(data[0], data[1], data[2]));
