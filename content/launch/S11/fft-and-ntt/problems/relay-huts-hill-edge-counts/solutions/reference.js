const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 998244353;

// a * b mod MOD without BigInt: the quotient from doubles, the remainder from 32-bit products.
function mul(a, b) {
  let r = (Math.imul(a, b) - Math.imul(MOD, Math.floor((a * b) / MOD))) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

function ntt(a, inverse) {
  const n = a.length;
  const w = new Int32Array(n);
  for (let h = 1; h < n; h *= 2) {
    let step = power(3, (MOD - 1) / (2 * h));
    if (inverse) step = power(step, MOD - 2);
    for (let j = 0, cur = 1; j < h; j++, cur = mul(cur, step)) w[h + j] = cur;
  }
  for (let k = 1; k < n; k *= 2) {
    const h = inverse ? k : n / (2 * k);
    for (let s = 0; s < n; s += 2 * h)
      for (let j = 0; j < h; j++) {
        const u = a[s + j];
        let v = a[s + j + h];
        if (inverse) v = mul(v, w[h + j]);
        const sum = u + v - MOD;
        const dif = u - v;
        a[s + j] = sum + (MOD & (sum >> 31));
        const d = dif + (MOD & (dif >> 31));
        a[s + j + h] = inverse ? d : mul(d, w[h + j]);
      }
  }
}

function multiply(a, b) {
  const size = a.length + b.length - 1;
  let n = 1;
  while (n < size) n *= 2;
  const x = new Int32Array(n);
  const y = new Int32Array(n);
  x.set(a);
  y.set(b);
  ntt(x, false);
  ntt(y, false);
  const scale = power(n, MOD - 2);
  for (let i = 0; i < n; i++) x[i] = mul(mul(x[i], y[i]), scale);
  ntt(x, true);
  return x.subarray(0, size);
}

// The counts v(r, 1..C) of a grid with r rows, where C = top.length.
function farRow(r, p, q, top, left) {
  const c = top.length;
  const size = r + c;
  const fact = new Array(size).fill(1);
  const inv = new Array(size).fill(1);
  for (let i = 1; i < size; i++) fact[i] = mul(fact[i - 1], i);
  inv[size - 1] = power(fact[size - 1], MOD - 2);
  for (let i = size - 1; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const down = mul(power(q, r), inv[r - 1]);
  const share = new Array(c);
  const values = new Array(r);
  let step = 1;
  for (let d = 0; d < c; d++, step = mul(step, p)) share[d] = mul(mul(mul(fact[r - 1 + d], inv[d]), down), step);
  const fromTop = multiply(top, share);
  step = 1;
  for (let e = 0; e < r; e++, step = mul(step, q)) values[r - 1 - e] = mul(mul(left[r - 1 - e], step), inv[e]);
  const joined = multiply(values, fact.slice(0, size - 1));
  const row = new Array(c);
  step = p;
  for (let j = 0; j < c; j++, step = mul(step, p)) row[j] = (fromTop[j] + mul(mul(joined[r - 1 + j], inv[j]), step)) % MOD;
  return row;
}

// Return the last row and the last column.
function relayEdges(p, q, top, left) {
  return [farRow(left.length, p, q, top, left), farRow(top.length, q, p, left, top)];
}

const [r, c, p, q] = data;
for (const edge of relayEdges(p, q, data.slice(4, 4 + c), data.slice(4 + c, 4 + c + r))) console.log(edge.join(" "));
