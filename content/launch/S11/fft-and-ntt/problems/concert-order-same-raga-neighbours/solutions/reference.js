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

// Return the number of programmes with exactly K repeats, for K = 0..n-1.
function neighbourCounts(counts) {
  const total = [0];
  for (const c of counts) total.push(total[total.length - 1] + c);
  const n = total[total.length - 1];
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inv[n] = power(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const productOf = (lo, hi) => {
    if (hi - lo === 1) {
      const c = counts[lo];
      const poly = new Int32Array(c + 1);
      for (let b = 1; b <= c; b++) poly[b] = mul(mul(mul(fact[c - 1], inv[b - 1]), inv[c - b]), inv[b]);
      return poly;
    }
    const half = (total[lo] + total[hi]) >> 1;
    let mid = lo + 1;
    let high = hi - 1;
    while (mid < high) {
      const m = (mid + high) >> 1;
      if (total[m] < half) mid = m + 1;
      else high = m;
    }
    const a = productOf(lo, mid);
    const b = productOf(mid, hi);
    if (a.length * b.length > 3000) return multiply(a, b);
    const out = new Int32Array(a.length + b.length - 1);
    for (let i = 0; i < a.length; i++)
      for (let j = 0; j < b.length; j++) out[i + j] = (out[i + j] + mul(a[i], b[j])) % MOD;
    return out;
  };
  const blocks = productOf(0, counts.length);
  const weighted = new Array(n);
  const signs = new Array(n);
  for (let j = 0; j < n; j++) {
    weighted[n - 1 - j] = mul(mul(blocks[n - j], fact[n - j]), fact[j]);
    signs[j] = j % 2 === 0 ? inv[j] : MOD - inv[j];
  }
  const joined = multiply(weighted, signs);
  const out = new Array(n);
  for (let k = 0; k < n; k++) out[k] = mul(joined[n - 1 - k], inv[k]);
  return out;
}

console.log(neighbourCounts(data.slice(1)).join(" "));
