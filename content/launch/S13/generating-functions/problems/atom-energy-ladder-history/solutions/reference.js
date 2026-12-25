const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

function ntt(a, back) {
  const n = a.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) [a[i], a[j]] = [a[j], a[i]];
  }
  const root = new Int32Array(Math.max(1, n / 2));
  for (let len = 2; len <= n; len *= 2) {
    const half = len / 2;
    let w = power(3, (MOD - 1) / len);
    if (back) w = power(w, MOD - 2);
    root[0] = 1;
    for (let i = 1; i < half; i++) root[i] = mul(root[i - 1], w);
    for (let s = 0; s < n; s += len)
      for (let i = 0; i < half; i++) {
        const u = a[s + i];
        const v = mul(a[s + i + half], root[i]);
        a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
        a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
      }
  }
  if (back) {
    const f = power(n, MOD - 2);
    for (let i = 0; i < n; i++) a[i] = mul(a[i], f);
  }
}

function multiply(a, b, keep) {
  let n = 1;
  while (n < a.length + b.length - 1 || n < keep) n *= 2;
  const x = new Int32Array(n);
  const y = new Int32Array(n);
  x.set(a);
  y.set(b);
  ntt(x, false);
  ntt(y, false);
  for (let i = 0; i < n; i++) x[i] = mul(x[i], y[i]);
  ntt(x, true);
  return x.slice(0, keep);
}

function widen(a, n) {
  const out = new Int32Array(n);
  out.set(a);
  return out;
}

// A matrix is its four entries in the order 00, 01, 10, 11.
function join(high, low, levels) {
  let n = 1;
  while (n < levels + 2) n *= 2;
  const h = high.map((x) => widen(x, n));
  const w = low.map((x) => widen(x, n));
  for (const x of [...h, ...w]) ntt(x, false);
  return [0, 1, 2, 3].map((k) => {
    const i = k & 2;
    const j = k & 1;
    const x = new Int32Array(n);
    for (let t = 0; t < n; t++) x[t] = (mul(h[i][t], w[j][t]) + mul(h[i + 1][t], w[2 + j][t])) % MOD;
    ntt(x, true);
    return x.slice(0, levels + 2);
  });
}

// Entry 00 of the result is the determinant of I - xT for the levels l..r-1.
function product(stay, both, l, r) {
  if (r - l <= 32) {
    const size = r - l + 2;
    const m = [0, 1, 2, 3].map(() => new Int32Array(size));
    m[0][0] = m[3][0] = 1;
    for (let i = l; i < r; i++) {
      const a = (MOD - stay[i]) % MOD;
      const b = (MOD - both[i]) % MOD;
      for (let j = 0; j < 2; j++) {
        const top = m[j].slice();
        for (let t = 1; t < size; t++) {
          const fall = t > 1 ? mul(b, m[2 + j][t - 2]) : 0;
          m[j][t] = (top[t] + mul(a, top[t - 1]) + fall) % MOD;
        }
        m[2 + j] = top;
      }
    }
    return m;
  }
  const mid = (l + r) >> 1;
  return join(product(stay, both, mid, r), product(stay, both, l, mid), r - l);
}

// stay[i], up[i], down[i] belong to level i + 1. Return the number of histories.
function countHistories(n, s, e, stay, up, down) {
  const m = stay.length;
  const lo = Math.min(s, e) - 1;
  const hi = Math.max(s, e) - 1;
  n -= hi - lo;
  if (n < 0) return 0;
  let direct = 1;
  for (let i = lo; i < hi; i++) direct = mul(direct, (s < e ? up[i] : down[i]) % MOD);
  const level = stay.map((x) => x % MOD);
  const both = [0];
  for (let i = 1; i < m; i++) both.push(mul(up[i - 1] % MOD, down[i - 1] % MOD));
  const below = product(level, both, 0, lo);
  const middle = product(level, both, lo, hi + 1);
  const above = product(level, both, hi + 1, m);
  let q = join(above, join(middle, below, hi + 1), m)[0].slice(0, m + 1);
  let p = multiply(below[0], above[0], m + 1).map((x) => mul(x, direct));
  let size = 1;
  while (size < 2 * m + 2) size *= 2;
  while (n > 0) {
    p = widen(p, size);
    q = widen(q, size);
    const flip = q.slice();
    for (let i = 1; i <= m; i += 2) flip[i] = (MOD - flip[i]) % MOD;
    ntt(p, false);
    ntt(q, false);
    ntt(flip, false);
    for (let i = 0; i < size; i++) {
      p[i] = mul(p[i], flip[i]);
      q[i] = mul(q[i], flip[i]);
    }
    ntt(p, true);
    ntt(q, true);
    for (let i = 0; i <= m; i++) {
      p[i] = p[2 * i + (n % 2)];
      q[i] = q[2 * i];
    }
    p = p.slice(0, m + 1);
    q = q.slice(0, m + 1);
    n = Math.floor(n / 2);
  }
  return p[0];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const m = data[0];
const [stay, up, down] = [data.slice(4, 4 + m), data.slice(4 + m, 3 + 2 * m), data.slice(3 + 2 * m, 2 + 3 * m)];
console.log(countHistories(data[1], data[2], data[3], stay, up, down));
