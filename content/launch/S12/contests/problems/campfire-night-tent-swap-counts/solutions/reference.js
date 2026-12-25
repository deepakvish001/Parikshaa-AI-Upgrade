const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const P = 998244353;

// a * b mod P without leaving exact numbers
function times(a, b) {
  const q = Math.floor((a * b) / P);
  let r = (Math.imul(a, b) - Math.imul(q, P)) | 0;
  if (r < 0) r += P;
  if (r >= P) r -= P;
  return r;
}

function power(a, e) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = times(r, a);
    a = times(a, a);
    e = Math.floor(e / 2);
  }
  return r;
}

function transform(a, back) {
  const n = a.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j |= bit;
    if (i < j) { const t = a[i]; a[i] = a[j]; a[j] = t; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    let step = power(3, (P - 1) / len);
    if (back) step = power(step, P - 2);
    const half = len >> 1, w = new Int32Array(half);
    w[0] = 1;
    for (let k = 1; k < half; k++) w[k] = times(w[k - 1], step);
    for (let i = 0; i < n; i += len) {
      for (let k = 0; k < half; k++) {
        const u = a[i + k], v = times(a[i + k + half], w[k]);
        a[i + k] = (u + v) % P;
        a[i + k + half] = (u - v + P) % P;
      }
    }
  }
  if (back) {
    const inv = power(n, P - 2);
    for (let i = 0; i < n; i++) a[i] = times(a[i], inv);
  }
}

function multiply(a, b) {
  const size = a.length + b.length - 1;
  let n = 1;
  while (n < size) n <<= 1;
  const x = new Int32Array(n), y = new Int32Array(n);
  x.set(a);
  y.set(b);
  transform(x, false);
  transform(y, false);
  for (let i = 0; i < n; i++) x[i] = times(x[i], y[i]);
  transform(x, true);
  return x.slice(0, size);
}

const gcdOf = (a, b) => (b === 0 ? a : gcdOf(b, a % b));

function tentCounts(n, d) {
  const fact = new Int32Array(2 * n + 1), inv = new Int32Array(2 * n + 1);
  fact[0] = 1;
  for (let i = 1; i <= 2 * n; i++) fact[i] = times(fact[i - 1], i);
  inv[2 * n] = power(fact[2 * n], P - 2);
  for (let i = 2 * n; i > 0; i--) inv[i - 1] = times(inv[i], i);
  const g = gcdOf(n, d), length = n / g, lines = 2 * length;
  let base = new Int32Array(length + 1), picks = Int32Array.of(1);
  for (let k = 0; k <= length; k++) base[k] = times(times(times(lines, fact[lines - k - 1]), inv[k]), inv[lines - 2 * k]);
  for (let e = g; e > 0;) {
    if (e % 2 === 1) picks = multiply(picks, base);
    e = Math.floor(e / 2);
    if (e > 0) base = multiply(base, base);
  }
  const top = new Int32Array(n + 1), signs = new Int32Array(n + 1), answer = new Array(n + 1);
  for (let k = 0; k <= n; k++) top[n - k] = times(times(picks[k], fact[n - k]), fact[k]);
  for (let j = 0; j <= n; j++) signs[j] = j % 2 === 0 ? inv[j] : (P - inv[j]) % P;
  const mixed = multiply(top, signs);
  for (let m = 0; m <= n; m++) answer[m] = times(mixed[n - m], inv[m]);
  return answer;
}

const [n, d] = data;
console.log(tentCounts(n, d).join(" "));
