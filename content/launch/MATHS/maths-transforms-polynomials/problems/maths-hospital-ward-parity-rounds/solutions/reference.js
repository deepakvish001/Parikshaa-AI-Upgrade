const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const P = 998244353;

function mm(a, b) {
  const q = Math.floor((a * b) / P);
  let r = (Math.imul(a, b) - Math.imul(q, P)) | 0;
  if (r < 0) r += P;
  if (r >= P) r -= P;
  return r;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mm(r, b);
    b = mm(b, b);
    e >>>= 1;
  }
  return r;
}

function ntt(a, back) {
  const n = a.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j |= bit;
    if (i < j) { const t = a[i]; a[i] = a[j]; a[j] = t; }
  }
  const w = new Int32Array((n >> 1) + 1);
  for (let half = 1; half < n; half *= 2) {
    let step = power(3, (P - 1) / (2 * half));
    if (back) step = power(step, P - 2);
    w[0] = 1;
    for (let i = 1; i < half; i++) w[i] = mm(w[i - 1], step);
    for (let s = 0; s < n; s += 2 * half)
      for (let i = 0; i < half; i++) {
        const u = a[s + i], v = mm(a[s + half + i], w[i]);
        a[s + i] = u >= P - v ? u - (P - v) : u + v;
        a[s + half + i] = u >= v ? u - v : u - v + P;
      }
  }
}

function multiply(x, y) {
  if (x.length === 0 || y.length === 0) return new Int32Array(0);
  const out = x.length + y.length - 1;
  let n = 1;
  while (n < out) n *= 2;
  const a = new Int32Array(n), b = new Int32Array(n);
  a.set(x);
  b.set(y);
  ntt(a, false);
  ntt(b, false);
  const scale = power(n, P - 2);
  for (let i = 0; i < n; i++) a[i] = mm(mm(a[i], b[i]), scale);
  ntt(a, true);
  return a.slice(0, out);
}

function solveDays(low, high, f0, g, e, f, part) {
  if (high - low <= 48) {
    for (let i = low; i < high; i++) {
      if (i === 0) {
        f[0] = f0;
        continue;
      }
      let r = part[i];
      for (let j = low; j < i; j++) r = (r + mm(f[j], g[i - j])) % P;
      f[i] = r % 2 === 0 ? (r + e[i]) % P : mm(r, e[i]);
    }
    return;
  }
  const mid = (low + high) >> 1;
  solveDays(low, mid, f0, g, e, f, part);
  const share = multiply(f.subarray(low, mid), g.subarray(1, high - low));
  for (let i = mid; i < high; i++) part[i] = (part[i] + share[i - low - 1]) % P;
  solveDays(mid, high, f0, g, e, f, part);
}

// g and e have n+1 places; place 0 is unused.
function wardCounts(f0, g, e) {
  const size = g.length;
  const f = new Int32Array(size), part = new Int32Array(size);
  solveDays(0, size, f0, g, e, f, part);
  return f;
}

const n = data[0];
const g = Int32Array.from([0, ...data.slice(2, 2 + n)]);
const e = Int32Array.from([0, ...data.slice(2 + n)]);
console.log(wardCounts(data[1], g, e).join(" "));
