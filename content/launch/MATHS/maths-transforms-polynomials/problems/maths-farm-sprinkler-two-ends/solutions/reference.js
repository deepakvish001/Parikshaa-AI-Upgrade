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

// Return the values left in beds L .. L+m-2.
function leftOver(f, g, L) {
  const n = f.length, m = g.length, rest = n - m + 1 - L;
  const front = multiply(f.slice(0, L), seriesInverse(g, L)).slice(0, L);
  const backF = f.slice(n - rest).reverse();
  const backG = g.slice().reverse();
  const back = multiply(backF, seriesInverse(backG, rest)).slice(0, rest).reverse();
  const water = f.slice();
  const one = multiply(front, g), two = multiply(back, g);
  for (let i = 0; i < one.length; i++) water[i] = (water[i] - one[i] + P) % P;
  for (let i = 0; i < two.length; i++) water[L + i] = (water[L + i] - two[i] + P) % P;
  return water.slice(L, L + m - 1);
}

const [n, m, L] = data;
const f = Int32Array.from(data.slice(3, 3 + n));
const g = Int32Array.from(data.slice(3 + n));
console.log(leftOver(f, g, L).join(" "));
