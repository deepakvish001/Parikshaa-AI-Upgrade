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

// p is prime. Return the number of pairs i < j for every signal 0..p-1, modulo MOD.
function signalCounts(p, keys) {
  const cnt = new Array(p).fill(0);
  for (const key of keys) cnt[key]++;
  const factors = [];
  for (let rest = p - 1, q = 2; rest > 1; q++)
    if (rest % q === 0) {
      factors.push(q);
      while (rest % q === 0) rest /= q;
    }
  const modPow = (b, e) => {
    let r = 1;
    for (; e > 0; e >>= 1, b = (b * b) % p) if (e & 1) r = (r * b) % p;
    return r;
  };
  let g = 1;
  while (factors.some((f) => modPow(g, (p - 1) / f) === 1)) g++;
  const byLog = new Array(p - 1);
  for (let e = 0, x = 1; e < p - 1; e++, x = (x * g) % p) byLog[e] = cnt[x];
  const product = multiply(byLog, byLog);
  const same = new Array(p).fill(0);
  for (let v = 1; v < p; v++) same[(v * v) % p] += cnt[v];
  const result = new Array(p).fill(0);
  const half = (MOD + 1) / 2;
  for (let e = 0, x = 1; e < p - 1; e++, x = (x * g) % p) {
    const ordered = product[e] + (e + p - 1 < product.length ? product[e + p - 1] : 0);
    result[x] = mul((((ordered - same[x]) % MOD) + MOD) % MOD, half);
  }
  const zeros = cnt[0];
  result[0] = ((zeros * (zeros - 1)) / 2 + zeros * (keys.length - zeros)) % MOD;
  return result;
}

console.log(signalCounts(data[0], data.slice(2)).join(" "));
