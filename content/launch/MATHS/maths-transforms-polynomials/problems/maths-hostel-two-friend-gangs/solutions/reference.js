const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = 998244353;
const INVM = 1 / M;

function mm(a, b) {
  let r = (Math.imul(a, b) - Math.imul(M, Math.floor(a * b * INVM))) | 0;
  if (r < 0) r += M;
  if (r >= M) r -= M;
  return r;
}

function powerMod(b, e) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mm(r, b);
    b = mm(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

function ntt(a, back) {
  const n = a.length;
  for (let h = back ? 1 : n >> 1; h >= 1 && h < n; h = back ? h * 2 : h >> 1) {
    const step = powerMod(3, back ? M - 1 - (M - 1) / (2 * h) : (M - 1) / (2 * h));
    const w = new Int32Array(h);
    w[0] = 1;
    for (let i = 1; i < h; i++) w[i] = mm(w[i - 1], step);
    for (let s = 0; s < n; s += 2 * h)
      for (let j = 0; j < h; j++) {
        const u = a[s + j];
        let v = a[s + j + h];
        if (back) {
          v = mm(v, w[j]);
          a[s + j + h] = u >= v ? u - v : u - v + M;
        } else {
          a[s + j + h] = mm(u >= v ? u - v : u - v + M, w[j]);
        }
        a[s + j] = (u + v) % M;
      }
  }
  if (back) {
    const shrink = powerMod(n, M - 2);
    for (let i = 0; i < n; i++) a[i] = mm(a[i], shrink);
  }
}

function resized(a, len) {
  const r = new Int32Array(len);
  r.set(a.length > len ? a.subarray(0, len) : a);
  return r;
}

// a times the already transformed hb, cyclic of length hb.length
function cyclic(a, hb) {
  const r = resized(a, hb.length);
  ntt(r, false);
  for (let i = 0; i < r.length; i++) r[i] = mm(r[i], hb[i]);
  ntt(r, true);
  return r;
}

function multiply(a, b) {
  const need = a.length + b.length - 1;
  let len = 1;
  while (len < need) len *= 2;
  const hb = resized(b, len);
  ntt(hb, false);
  return cyclic(a, hb).subarray(0, need);
}
function seriesInverse(f, n) {
  let g = Int32Array.of(powerMod(f[0], M - 2));
  for (let m = 1; m < n; m *= 2) {
    const hg = resized(g, 2 * m);
    ntt(hg, false);
    const p = cyclic(resized(f, 2 * m), hg);
    p.fill(0, 0, m);
    const e = cyclic(p, hg);
    const next = resized(g, 2 * m);
    for (let i = m; i < 2 * m; i++) next[i] = (M - e[i]) % M;
    g = next;
  }
  return resized(g, n);
}
// g[m] is the number of all arrangements of m students; g[0] is 1. Return the answers for 1..n.
function twoGangs(n, g) {
  const fact = new Int32Array(n + 1);
  const ifact = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = mm(fact[i - 1], i);
  ifact[n] = powerMod(fact[n], M - 2);
  for (let i = n; i > 0; i--) ifact[i - 1] = mm(ifact[i], i);
  const egf = new Int32Array(n + 1);
  const slope = new Int32Array(n);
  egf[0] = 1;
  for (let m = 1; m <= n; m++) egf[m] = mm(g[m], ifact[m]);
  for (let m = 1; m <= n; m++) slope[m - 1] = mm(m, egf[m]);
  const ratio = multiply(slope, seriesInverse(egf, n));
  const single = new Int32Array(n + 1);
  for (let m = 1; m <= n; m++) single[m] = mm(mm(ratio[m - 1], ifact[m]), fact[m - 1]);
  const square = multiply(single, single);
  const half = (M + 1) / 2;
  const result = new Array(n).fill(0);
  for (let m = 1; m <= n; m++) result[m - 1] = mm(mm(square[m], half), fact[m]);
  return result;
}

const n = data[0];
console.log(twoGangs(n, [1, ...data.slice(1)]).join(" "));
