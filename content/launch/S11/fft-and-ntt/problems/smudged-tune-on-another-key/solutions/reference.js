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

// 0 is a smudged note. Return the starts (from 1) where the tune fits after adding one number.
function tuneStarts(song, tune) {
  const n = song.length;
  const m = tune.length;
  const flipped = tune.slice().reverse();
  const inSong = song.map((x) => (x > 0 ? 1 : 0));
  const inTune = flipped.map((x) => (x > 0 ? 1 : 0));
  const both = multiply(inSong, inTune);
  const songSum = multiply(song, inTune);
  const tuneSum = multiply(inSong, flipped);
  const sq1 = multiply(song.map((x) => x * x), inTune);
  const sq2 = multiply(inSong, flipped.map((x) => x * x));
  const cross = multiply(song, flipped);
  const out = [];
  for (let s = 0; s <= n - m; s++) {
    const at = m - 1 + s;
    const total = songSum[at] - tuneSum[at];
    const squares = sq1[at] - 2 * cross[at] + sq2[at];
    if (both[at] * squares === total * total) out.push(s + 1);
  }
  return out;
}

const n = data[0];
const out = tuneStarts(data.slice(2, 2 + n), data.slice(2 + n));
console.log(out.length);
if (out.length > 0) console.log(out.join(" "));
