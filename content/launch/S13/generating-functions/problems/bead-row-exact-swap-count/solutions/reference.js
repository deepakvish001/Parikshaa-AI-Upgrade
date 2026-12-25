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

// f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r.
function solve(l, r, s, f, total, inv) {
  if (r - l <= 64) {
    for (let i = Math.max(l, 1); i < r; i++) {
      let here = total[i];
      for (let j = l; j < i; j++) here += mul(f[j], s[i - j]);
      f[i] = mul(here % MOD, inv[i]);
    }
    return;
  }
  const mid = (l + r) >> 1;
  solve(l, mid, s, f, total, inv);
  const part = multiply(f.subarray(l, mid), s.subarray(0, r - l), r - l);
  for (let i = mid; i < r; i++) total[i] = (total[i] + part[i - l]) % MOD;
  solve(mid, r, s, f, total, inv);
}

// counts[i] is the number of beads of shade i + 1. Return the number of rows that need k swaps.
function countRows(k, counts) {
  let beads = 0;
  const big = new Int32Array(k + 2);
  for (const c of counts) {
    beads += c;
    big[Math.min(c, k + 1)]++;
  }
  const sum = new Float64Array(k + 1);
  let blocks = big[k + 1]; // shades with at least i beads
  for (let i = k; i > 0; i--) {
    blocks += big[i];
    const powerOfI = blocks - (i <= beads ? 1 : 0);
    for (let j = i; j <= k; j += i) sum[j] += powerOfI * i;
  }
  const s = Int32Array.from(sum, (x) => ((x % MOD) + MOD) % MOD);
  const inv = new Int32Array(k + 2);
  inv[1] = 1;
  for (let i = 2; i <= k; i++) inv[i] = mul(MOD - Math.floor(MOD / i), inv[MOD % i]);
  const f = new Int32Array(k + 1);
  f[0] = 1;
  solve(0, k + 1, s, f, new Float64Array(k + 1), inv);
  return f[k];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(countRows(data[1], data.slice(2, 2 + data[0])));
