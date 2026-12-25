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
  if (x.length <= 40 || y.length <= 40) {
    const small = new Int32Array(out);
    for (let i = 0; i < x.length; i++)
      for (let j = 0; j < y.length; j++) small[i + j] = (small[i + j] + mm(x[i], y[j])) % P;
    return small;
  }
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

function solveRange(players, low, high) {
  if (high - low === 1) {
    const w = players[low];
    const doubled = new Int32Array(2 * w.length - 1);
    for (let r = 0; r < w.length; r++) doubled[2 * r] = w[r];
    return [w, doubled];
  }
  const mid = (low + high) >> 1;
  const [a1, b1] = solveRange(players, low, mid);
  const [a2, b2] = solveRange(players, mid, high);
  let left = multiply(b1, a2);
  let right = multiply(a1, b2);
  if (left.length < right.length) [left, right] = [right, left];
  for (let i = 0; i < right.length; i++) left[i] = (left[i] + right[i]) % P;
  return [multiply(a1, a2), left];
}

// players[i][r] is the number of ways player i scores r runs.
function captainTotals(players) {
  return solveRange(players, 0, players.length)[1];
}

const players = [];
let at = 1;
for (let i = 0; i < data[0]; i++) {
  const d = data[at];
  players.push(Int32Array.from(data.slice(at + 1, at + d + 2)));
  at += d + 2;
}
console.log(captainTotals(players).join(" "));
