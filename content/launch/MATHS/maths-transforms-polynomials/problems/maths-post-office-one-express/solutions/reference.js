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
function seriesExp(given, n) {
  let len = 1;
  while (len < n) len *= 2;
  const f = resized(given, len);
  const inv = new Int32Array(len + 1);
  inv[1] = 1;
  for (let i = 2; i <= len; i++) inv[i] = mm(M - Math.floor(M / i), inv[M % i]);
  const g = new Int32Array(len);
  const h = new Int32Array(len);
  g[0] = 1;
  h[0] = 1;
  for (let m = 1; m < n; m *= 2) {
    const hg = resized(g.subarray(0, m), 2 * m);
    ntt(hg, false);
    const q = new Int32Array(m - 1);
    const d = new Int32Array(m);
    const e = new Int32Array(m);
    for (let i = 1; i < m; i++) q[i - 1] = mm(i, f[i]);
    const s = cyclic(q, hg);
    const hh = resized(h.subarray(0, m), 2 * m);
    ntt(hh, false);
    for (let i = 0; i < m; i++) d[i] = (M - s[m - 1 + i]) % M;
    const t = cyclic(d, hh);
    for (let k = 0; k < m; k++) e[k] = (f[m + k] - mm(t[k], inv[m + k]) + M) % M;
    g.set(cyclic(e, hg).subarray(0, m), m);
    if (2 * m < n) {
      const p = cyclic(g.subarray(0, 2 * m), hh);
      p.fill(0, 0, m);
      const z = cyclic(p, hh);
      for (let i = m; i < 2 * m; i++) h[i] = (M - z[i]) % M;
    }
  }
  return g.subarray(0, n);
}
// c[k] and e[k] are the ways for a bundle of k letters; place 0 is 0. Return the counts for 1..n.
function expressPost(n, c, e) {
  const fact = new Int32Array(n + 1);
  const ifact = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = mm(fact[i - 1], i);
  ifact[n] = powerMod(fact[n], M - 2);
  for (let i = n; i > 0; i--) ifact[i - 1] = mm(ifact[i], i);
  const plain = new Int32Array(n + 1);
  const fast = new Int32Array(n + 1);
  for (let k = 1; k <= n; k++) {
    plain[k] = mm(c[k], ifact[k]);
    fast[k] = mm(e[k], ifact[k]);
  }
  const packed = seriesExp(plain, n + 1);
  const both = multiply(fast, packed);
  const result = new Array(n).fill(0);
  for (let m = 1; m <= n; m++) result[m - 1] = mm(both[m], fact[m]);
  return result;
}

const n = data[0];
console.log(expressPost(n, [0, ...data.slice(1, n + 1)], [0, ...data.slice(n + 1)]).join(" "));
