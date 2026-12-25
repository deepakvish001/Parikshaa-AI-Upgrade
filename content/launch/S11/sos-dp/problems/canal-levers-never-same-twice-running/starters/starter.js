const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;

function mul(a, b) {
  let r = (Math.imul(a, b) - Math.imul(M, Math.floor((a * b) / M))) | 0;
  if (r < 0) r += M;
  if (r >= M) r -= M;
  return r;
}

function transform(v) {
  const size = v.length;
  for (let h = 1; h < size; h *= 2)
    for (let s = 0; s < size; s += 2 * h)
      for (let i = s; i < s + h; i++) {
        const p = v[i], r = v[i + h];
        v[i] = (p + r) % M;
        v[i + h] = (p - r + M) % M;
      }
}

// sequences of k pulls for one transform index
function walks(c, n, k) {
  const cm = ((c % M) + M) % M;
  if (k === 1) return cm;
  const d = n - 1;
  let u = 0, w = 1;
  for (let bit = 30; bit >= 0; bit--) {
    const u2 = mul(u, (2 * w - mul(cm, u) + M) % M);
    const w2 = (mul(w, w) - mul(d, mul(u, u)) + M) % M;
    u = u2;
    w = w2;
    if (((k - 2) >> bit) & 1) {
      const next = (mul(cm, w) - mul(d, u) + M) % M;
      u = w;
      w = next;
    }
  }
  const second = (mul(cm, cm) - (n % M) + M) % M;
  return (mul(second, w) - mul(mul(d, cm), u) + M) % M;
}

function leverWays(m, k, a, t) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
