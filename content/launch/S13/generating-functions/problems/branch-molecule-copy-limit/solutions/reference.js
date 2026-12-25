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

// The transform of a[l..r) with zeros behind it, len numbers in all.
function piece(a, l, r, len) {
  const out = new Int32Array(len);
  out.set(a.subarray(l, r));
  ntt(out, false);
  return out;
}

// c is a BigInt.
function countMolecules(n, c, k) {
  let size = 1;
  while (size < n) size *= 2;
  const elements = Number(c % BigInt(MOD));
  const copies = Math.min(k, n);
  const f = new Int32Array(size); // f[i]: sets of branches with i atoms in total
  const s = new Int32Array(size);
  const total = new Float64Array(size);
  const inv = new Int32Array(n + 2);
  inv[1] = 1;
  for (let i = 2; i <= n; i++) inv[i] = mul(MOD - Math.floor(MOD / i), inv[MOD % i]);

  // f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r.
  function grow(l, r) {
    if (l >= n) return;
    if (r - l <= 64) {
      for (let i = l; i < Math.min(r, n); i++) {
        let here = total[i];
        for (let a = l; a < i; a++) here += mul(f[a], s[i - a]);
        if (l > 0) for (let b = l; b <= i; b++) here += mul(s[b], f[i - b]);
        f[i] = i === 0 ? 1 : mul(here % MOD, inv[i]);
        const d = i + 1;
        const add = mul(mul(elements, f[i]), d);
        const less = mul((MOD - add) % MOD, copies + 1);
        for (let j = d; j < n; j += d) s[j] = (s[j] + add) % MOD;
        for (let j = (copies + 1) * d; j < n; j += (copies + 1) * d) s[j] = (s[j] + less) % MOD;
      }
      return;
    }
    const mid = (l + r) / 2;
    grow(l, mid);
    if (mid >= n) return;
    const len = r - l; // sums that pass len wrap around to places before mid, which are not read
    const a = piece(f, l, mid, len);
    const b = piece(s, 0, l === 0 ? mid : len, len);
    for (let i = 0; i < len; i++) a[i] = mul(a[i], b[i]);
    if (l > 0) {
      const x = piece(s, l, mid, len);
      const y = piece(f, 0, len, len);
      for (let i = 0; i < len; i++) a[i] = (a[i] + mul(x[i], y[i])) % MOD;
    }
    ntt(a, true);
    for (let i = mid; i < r; i++) total[i] += a[i - l];
    grow(mid, r);
  }

  grow(0, size);
  return mul(elements, f[n - 1]);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
console.log(countMolecules(Number(data[0]), BigInt(data[1]), Number(data[2])));
