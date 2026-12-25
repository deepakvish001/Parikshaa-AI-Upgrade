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

// 1 / a(x), the first n terms; the known part doubles each time.
function inverse(a, n) {
  const out = new Int32Array(n);
  out[0] = power(a[0], MOD - 2);
  for (let have = 1; have < n; ) {
    const keep = Math.min(2 * have, n);
    const known = out.slice(0, have);
    const fix = multiply(a.slice(0, keep), known, keep).slice(have);
    for (let i = 0; i < fix.length; i++) fix[i] = (MOD - fix[i]) % MOD;
    out.set(multiply(known, fix, keep - have), have);
    have = keep;
  }
  return out;
}

// The first keep coefficients of the product of (1 + c * x) over shades[l..r).
function climbing(shades, l, r, keep) {
  if (r - l <= 32) {
    const p = new Int32Array(r - l + 1);
    p[0] = 1;
    for (let i = l; i < r; i++) for (let j = i - l + 1; j > 0; j--) p[j] = (p[j] + mul(shades[i] % MOD, p[j - 1])) % MOD;
    return p.slice(0, keep);
  }
  const mid = (l + r) >> 1;
  const a = climbing(shades, l, mid, keep);
  const b = climbing(shades, mid, r, keep);
  return multiply(a, b, Math.min(keep, a.length + b.length - 1));
}

// shades[i] is the number of shades of level i + 1. Return the number of strands that do not break.
function countStrands(n, k, shades) {
  const climb = climbing(shades, 0, shades.length, n + 1);
  const signed = new Int32Array(n + 1);
  for (let j = 0; j <= n; j++) {
    const e = j < climb.length && j % k <= 1 ? climb[j] : 0;
    signed[j] = j % k === 1 ? (MOD - e) % MOD : e;
  }
  return inverse(signed, n + 1)[n];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(countStrands(data[0], data[2], data.slice(3, 3 + data[1])));
