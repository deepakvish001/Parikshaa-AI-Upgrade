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

function seriesInverse(a, n) {
  if (n === 0) return new Int32Array(0);
  let g = Int32Array.of(power(a[0], P - 2));
  let m = 1;
  while (m < n) {
    m = Math.min(2 * m, n);
    const t = new Int32Array(m);
    t.set(multiply(a.slice(0, m), g).slice(0, m));
    for (let i = 0; i < m; i++) t[i] = (P - t[i]) % P;
    t[0] = (t[0] + 2) % P;
    g = multiply(g, t).slice(0, m);
  }
  return g;
}

// the smaller square root of x modulo P, or -1
function squareRoot(x) {
  if (power(x, (P - 1) / 2) !== 1) return -1;
  let m = 23, c = power(3, 119), t = power(x, 119), r = power(x, 60);
  while (t !== 1) {
    let i = 0;
    for (let u = t; u !== 1; u = mm(u, u)) i++;
    const b = power(c, 2 ** (m - i - 1));
    m = i;
    c = mm(b, b);
    t = mm(t, c);
    r = mm(r, b);
  }
  return Math.min(r, P - r);
}

// Return the register, or an empty array if there is none.
function recoverShelf(c) {
  const n = c.length;
  const a = new Int32Array(n);
  let t = 0;
  while (t < n && c[t] === 0) t++;
  if (t === n) return a;
  const first = t % 2 === 0 ? squareRoot(c[t]) : -1;
  if (first < 0) return [];
  const b = Int32Array.from(c.slice(t));
  let r = Int32Array.of(first), m = 1;
  const len = b.length, half = (P + 1) / 2;
  while (m < len) {
    m = Math.min(2 * m, len);
    const wider = new Int32Array(m);
    wider.set(r);
    const q = multiply(b.slice(0, m), seriesInverse(wider, m));
    for (let i = 0; i < m; i++) wider[i] = mm((wider[i] + q[i]) % P, half);
    r = wider;
  }
  a.set(r, t / 2);
  return a;
}

const c = data.slice(1);
const a = recoverShelf(c);
console.log(a.length ? a.join(" ") : "-1");
