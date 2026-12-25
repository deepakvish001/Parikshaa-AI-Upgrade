const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;
function mul(x, y) {
  return ((x * (y >>> 16)) % M * 65536 + x * (y & 65535)) % M;
}

function countMornings(c, s, a, d) {
  const n = a + d;
  const fact = new Int32Array(n + 1);
  const inv = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  let b = fact[n];
  let r = 1;
  for (let e = M - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) r = mul(r, b);
    b = mul(b, b);
  }
  inv[n] = r;
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const every = (start, m) => {
    let total = 0;
    for (let u = ((start % m) + m) % m; u <= n; u += m) total = (total + mul(inv[u], inv[n - u])) % M;
    return mul(total, fact[n]);
  };
  const paths = (lo, hi) => {
    const end = s + a - d;
    if (s < lo || s > hi || end < lo || end > hi) return 0;
    const m = hi - lo + 2;
    return (every(a, m) - every(d - 1 - (s - lo), m) + M) % M;
  };
  const total = paths(0, c) - paths(1, c) - paths(0, c - 1) + paths(1, c - 1);
  return ((total % M) + M) % M;
}

console.log(String(countMornings(data[0], data[1], data[2], data[3])));
