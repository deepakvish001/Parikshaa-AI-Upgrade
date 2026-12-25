const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const P = 998244353;

function times(a, b) {
  const q = Math.floor((a * b) / P);
  let r = (Math.imul(a, b) - Math.imul(q, P)) | 0;
  if (r < 0) r += P;
  if (r >= P) r -= P;
  return r;
}

function power(x, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), x = times(x, x)) if (e % 2) r = times(r, x);
  return r;
}

function transform(a, roots) {
  const size = a.length;
  for (let i = 1, j = 0; i < size; i++) {
    let bit = size >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j |= bit;
    if (i < j) {
      const s = a[i];
      a[i] = a[j];
      a[j] = s;
    }
  }
  for (let half = 1; half < size; half *= 2)
    for (let i = 0; i < size; i += 2 * half)
      for (let k = 0; k < half; k++) {
        const u = a[i + k];
        const v = times(a[i + half + k], roots[half + k]);
        const s = u + v - P;
        const d = u - v;
        a[i + k] = s + ((s >> 31) & P);
        a[i + half + k] = d + ((d >> 31) & P);
      }
}

function product(x, y, roots) {
  const size = x.length;
  const r = new Int32Array(size);
  for (let i = 0; i < size; i++) r[i] = times(x[i], y[i]);
  transform(r, roots);
  r.subarray(1).reverse();
  const inv = power(size, P - 2);
  for (let i = 0; i < size; i++) r[i] = times(r[i], inv);
  return r;
}

// Return the positions (from 1, increasing) where the die fits on the bar.
function fitPositions(bar, die) {
  const n = bar.length;
  const m = die.length;
  let size = 1;
  while (size < n + m) size *= 2;
  const roots = new Int32Array(size);
  for (let half = 1; half < size; half *= 2) {
    const step = power(3, (P - 1) / (2 * half));
    for (let k = 0, w = 1; k < half; k++, w = times(w, step)) roots[half + k] = w;
  }
  const t = [0, 1, 2].map(() => new Int32Array(size));
  const p = [0, 1, 2].map(() => new Int32Array(size));
  for (let i = 0; i < n; i++)
    if (bar[i]) {
      t[0][i] = 1;
      t[1][i] = bar[i];
      t[2][i] = bar[i] * bar[i];
    }
  for (let i = 0; i < m; i++) {
    const v = die[m - 1 - i];
    if (v) {
      p[0][i] = 1;
      p[1][i] = v;
      p[2][i] = v * v;
    }
  }
  for (let e = 0; e < 3; e++) {
    transform(t[e], roots);
    transform(p[e], roots);
  }
  const count = product(t[0], p[0], roots);
  const a = product(t[1], p[0], roots);
  const b = product(t[0], p[1], roots);
  const c = product(t[2], p[0], roots);
  const d = product(t[1], p[1], roots);
  const e = product(t[0], p[2], roots);
  const found = [];
  for (let i = 0; i + m <= n; i++) {
    const at = i + m - 1;
    const k = count[at];
    const total = a[at] - b[at];
    const squares = c[at] - 2 * d[at] + e[at];
    if (k * squares === total * total) found.push(i + 1);
  }
  return found;
}

const [n, m] = data;
const found = fitPositions(data.slice(2, 2 + n), data.slice(2 + n, 2 + n + m));
console.log(found.length);
if (found.length) console.log(found.join(" "));
