const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

function mul(a, b) {
  let r = (Math.imul(a, b) - Math.imul(MOD, Math.floor((a * b) / MOD))) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, b);
    b = mul(b, b);
    e >>= 1;
  }
  return r;
}

function transform(a, back) {
  const n = a.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      const s = a[i];
      a[i] = a[j];
      a[j] = s;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    let w = power(3, (MOD - 1) / len);
    if (back) w = power(w, MOD - 2);
    const half = len >> 1;
    const roots = new Int32Array(half);
    roots[0] = 1;
    for (let i = 1; i < half; i++) roots[i] = mul(roots[i - 1], w);
    for (let i = 0; i < n; i += len) {
      for (let k = 0; k < half; k++) {
        const u = a[i + k], v = mul(a[i + k + half], roots[k]);
        const s = u + v;
        a[i + k] = s >= MOD ? s - MOD : s;
        a[i + k + half] = u >= v ? u - v : u - v + MOD;
      }
    }
  }
  if (back) {
    const inverse = power(n, MOD - 2);
    for (let i = 0; i < n; i++) a[i] = mul(a[i], inverse);
  }
}

function times(a, b) {
  const size = a.length + b.length - 1;
  if (Math.min(a.length, b.length) <= 40) {
    const c = new Int32Array(size);
    for (let i = 0; i < a.length; i++)
      for (let j = 0; j < b.length; j++) c[i + j] = (c[i + j] + mul(a[i], b[j])) % MOD;
    return c;
  }
  let len = 1;
  while (len < size) len <<= 1;
  const p = new Int32Array(len), q = new Int32Array(len);
  p.set(a);
  q.set(b);
  transform(p, false);
  transform(q, false);
  for (let i = 0; i < len; i++) p[i] = mul(p[i], q[i]);
  transform(p, true);
  return p.slice(0, size);
}

// x and y are the two noisy cabins of each crew. Return the count mod 998244353.
function countPlans(m, x, y, t) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
