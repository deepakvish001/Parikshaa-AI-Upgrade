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

// Return the probability (mod MOD) of every position 1..m after k turns.
function needleOdds(m, s, k, jumps) {
  const size = 2 * (m - 1);
  const share = power(2 * jumps.length, MOD - 2);
  let step = new Array(size).fill(0);
  let result = new Array(size).fill(0);
  for (const d of jumps) {
    step[d] = (step[d] + share) % MOD;
    step[size - d] = (step[size - d] + share) % MOD;
  }
  result[0] = 1;
  const around = (a, b) => {
    const full = multiply(a, b);
    const out = new Array(size);
    for (let i = 0; i < size; i++) out[i] = (full[i] + (i + size < full.length ? full[i + size] : 0)) % MOD;
    return out;
  };
  while (k > 0) {
    if (k % 2 === 1) result = around(result, step);
    k = Math.floor(k / 2);
    if (k > 0) step = around(step, step);
  }
  const start = s - 1;
  const odds = [];
  for (let x = 0; x < m; x++) {
    let value = result[(x - start + size) % size];
    if (x > 0 && x < m - 1) value += result[(((-x - start) % size) + size) % size];
    odds.push(value % MOD);
  }
  return odds;
}

console.log(needleOdds(data[0], data[1], data[2], data.slice(4)).join(" "));
