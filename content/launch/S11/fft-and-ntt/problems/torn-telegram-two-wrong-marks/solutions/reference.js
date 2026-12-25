const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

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

// Return [start, k, slip places...] for every start with k <= 2 slips.
function nearMatches(tape, word) {
  const n = tape.length;
  const m = word.length;
  const tapeDot = Array.from(tape, (c) => (c === "." ? 1 : 0));
  const tapeDash = Array.from(tape, (c) => (c === "-" ? 1 : 0));
  const sums = [];
  for (let e = 0; e < 3; e++) {
    const onDot = new Array(m).fill(0);
    const onDash = new Array(m).fill(0);
    for (let i = 0; i < m; i++) {
      const j = m - 1 - i;
      const weight = e === 0 ? 1 : e === 1 ? j : mul(j, j);
      if (word[j] === "-") onDot[i] = weight;
      if (word[j] === ".") onDash[i] = weight;
    }
    const first = multiply(tapeDot, onDot);
    const second = multiply(tapeDash, onDash);
    const row = [];
    for (let s = 0; s <= n - m; s++) row.push((first[m - 1 + s] + second[m - 1 + s]) % MOD);
    sums.push(row);
  }
  const out = [];
  for (let s = 0; s <= n - m; s++) {
    const k = sums[0][s];
    if (k === 0) out.push([s + 1, 0]);
    if (k === 1) out.push([s + 1, 1, sums[1][s] + 1]);
    if (k === 2) {
      const total = sums[1][s];
      const squared = (((2 * sums[2][s] - total * total) % MOD) + MOD) % MOD;
      const gap = Math.round(Math.sqrt(squared));
      out.push([s + 1, 2, (total - gap) / 2 + 1, (total + gap) / 2 + 1]);
    }
  }
  return out;
}

const out = nearMatches(data[2], data[3]);
console.log([String(out.length), ...out.map((row) => row.join(" "))].join("\n"));
