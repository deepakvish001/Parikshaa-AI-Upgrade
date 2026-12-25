const tape = require("fs").readFileSync(0, "utf8").trim();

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

// tape is made of '.', '-' and '?'. Return every possible gap in increasing order.
function echoGaps(tape) {
  const n = tape.length;
  const dot = Array.from(tape, (c) => (c === "." ? 1 : 0));
  const dash = Array.from(tape, (c) => (c === "-" ? 1 : 0));
  const backDot = dot.slice().reverse();
  const backDash = dash.slice().reverse();
  const dotDot = multiply(dot, backDot);
  const dashDash = multiply(dash, backDash);
  const dotDash = multiply(dot, backDash);
  const dashDot = multiply(dash, backDot);
  const out = [];
  for (let p = 1; p <= n; p++) {
    let good = true;
    for (let d = p, odd = true; d < n && good; d += p, odd = !odd) {
      const at = n - 1 + d;
      if (odd ? dotDot[at] + dashDash[at] : dotDash[at] + dashDot[at]) good = false;
    }
    if (good) out.push(p);
  }
  return out;
}

const out = echoGaps(tape);
console.log(out.length);
console.log(out.join(" "));
