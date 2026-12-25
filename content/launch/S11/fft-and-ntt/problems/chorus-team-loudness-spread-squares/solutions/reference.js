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

// Return for k = 1..n the sum of (max - min)^2 over all k singers, modulo MOD.
function spreadTotals(a) {
  const n = a.length;
  const v = a.slice().sort((x, y) => x - y).map((x) => x % MOD);
  const cross = multiply(v, v.slice().reverse());
  const squares = new Array(n + 1).fill(0);
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 0; i < n; i++) squares[i + 1] = (squares[i] + mul(v[i], v[i])) % MOD;
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  inv[n] = power(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const weighted = new Array(n).fill(0);
  for (let d = 1; d < n; d++) {
    const pairs = (squares[n] - squares[d] + squares[n - d] - 2 * cross[n - 1 + d]) % MOD;
    weighted[d] = mul((pairs + MOD) % MOD, fact[d - 1]);
  }
  const joined = multiply(weighted, inv.slice(0, n).reverse());
  const out = new Array(n).fill(0);
  for (let k = 2; k <= n; k++) out[k - 1] = mul(joined[k - 1 + n - 1], inv[k - 2]);
  return out;
}

console.log(spreadTotals(data.slice(1)).join(" "));
