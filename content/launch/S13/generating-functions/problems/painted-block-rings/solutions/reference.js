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

// chains[i] is the number of chains of length i, chains[0] = 1 (an Int32Array).
// Return an array with the numbers of painted rings of length 1..n.
function countRings(n, k, chains) {
  const q = (k - 1) % MOD;
  const rest = inverse(chains, n + 1);
  const weight = new Int32Array(n + 1);
  const a = new Int32Array(n + 1);
  const b = new Int32Array(n + 1);
  a[0] = b[0] = 1;
  for (let i = 1; i <= n; i++) {
    const kinds = (MOD - rest[i]) % MOD;
    a[i] = (MOD - mul(q, kinds)) % MOD;
    b[i] = kinds;
    weight[i] = mul(i, kinds);
  }
  const first = inverse(a, n + 1);
  const second = inverse(b, n + 1);
  const tail = first.map((x, i) => mul((x - second[i] + MOD) % MOD, q));
  return multiply(weight, tail, n + 1).slice(1);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(countRings(data[0], data[1], Int32Array.of(1, ...data.slice(2))).join(" "));
