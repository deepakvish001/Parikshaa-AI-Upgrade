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
  const size = 1 << m;
  const cnt = new Array(size).fill(0);
  for (const x of a) cnt[x]++;
  transform(cnt);
  const n = a.length;
  const seen = new Map();
  const val = new Array(size);
  for (let x = 0; x < size; x++) {
    const c = cnt[x] <= n ? cnt[x] : cnt[x] - M;
    if (!seen.has(c)) seen.set(c, walks(c, n, k));
    val[x] = seen.get(c);
  }
  transform(val);
  let inv = 1, base = size, e = M - 2;
  while (e > 0) {
    if (e % 2 === 1) inv = mul(inv, base);
    base = mul(base, base);
    e = Math.floor(e / 2);
  }
  return t.map((y) => mul(val[y], inv));
}

const n = data[0], m = data[2], k = data[3];
console.log(leverWays(m, k, data.slice(4, 4 + n), data.slice(4 + n)).join(" "));
