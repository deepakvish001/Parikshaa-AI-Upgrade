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

// pitches are 1..10. Return the gap of every start, in order.
function pitchGaps(recording, phrase) {
  const n = recording.length;
  const m = phrase.length;
  const both = new Array(n - m + 1).fill(0);
  const flipped = phrase.slice().reverse();
  for (let level = 1; level <= 10; level++) {
    const product = multiply(recording.map((x) => (x >= level ? 1 : 0)), flipped.map((x) => (x >= level ? 1 : 0)));
    for (let s = 0; s <= n - m; s++) both[s] += product[m - 1 + s];
  }
  let total = 0;
  let window = 0;
  for (let i = 0; i < m; i++) {
    total += phrase[i];
    window += recording[i];
  }
  const out = [];
  for (let s = 0; s <= n - m; s++) {
    out.push(window + total - 2 * both[s]);
    if (s + m < n) window += recording[s + m] - recording[s];
  }
  return out;
}

const n = data[0];
console.log(pitchGaps(data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
