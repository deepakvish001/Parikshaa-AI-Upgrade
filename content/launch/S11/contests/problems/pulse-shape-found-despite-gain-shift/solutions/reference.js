const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function transform(re, im, c, sn) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j |= bit;
    if (i < j) {
      let x = re[i];
      re[i] = re[j];
      re[j] = x;
      x = im[i];
      im[i] = im[j];
      im[j] = x;
    }
  }
  for (let half = 1; half < n; half *= 2) {
    const step = n / (2 * half);
    for (let start = 0; start < n; start += 2 * half)
      for (let i = 0; i < half; i++) {
        const u = start + i;
        const v = u + half;
        const x = re[v] * c[i * step] - im[v] * sn[i * step];
        const y = re[v] * sn[i * step] + im[v] * c[i * step];
        re[v] = re[u] - x;
        im[v] = im[u] - y;
        re[u] += x;
        im[u] += y;
      }
  }
}

function multiply(a, b) {
  let n = 1;
  while (n < a.length + b.length) n *= 2;
  const c = new Float64Array(n / 2 + 1);
  const sn = new Float64Array(n / 2 + 1);
  for (let i = 0; i < n / 2; i++) {
    c[i] = Math.cos((2 * Math.PI * i) / n);
    sn[i] = Math.sin((2 * Math.PI * i) / n);
  }
  const ar = new Float64Array(n);
  const ai = new Float64Array(n);
  const br = new Float64Array(n);
  const bi = new Float64Array(n);
  ar.set(a);
  br.set(b);
  transform(ar, ai, c, sn);
  transform(br, bi, c, sn);
  for (let i = 0; i < n; i++) {
    const x = ar[i] * br[i] - ai[i] * bi[i];
    const y = ar[i] * bi[i] + ai[i] * br[i];
    ar[i] = x;
    ai[i] = -y;
  }
  transform(ar, ai, c, sn);
  return ar.map((v) => Math.round(v / n));
}

// return the starts (counted from 1) at which the pulse appears
function findPulse(s, t) {
  const n = s.length;
  const m = t.length;
  const weight = t.map((v) => (v ? 1 : 0));
  const first = weight.indexOf(1);
  let known = 0;
  let pulseSum = 0;
  let pulseSquares = 0;
  for (const v of t) {
    if (v) known++;
    pulseSum += v;
    pulseSquares += v * v;
  }
  const backward = weight.slice().reverse();
  const squares = multiply(backward, s.map((v) => v * v));
  const crossed = multiply(t.slice().reverse(), s);
  const plain = multiply(backward, s);
  const starts = [];
  for (let d = 0; d + m <= n; d++) {
    const c = s[d + first] - t[first];
    const k = m - 1 + d;
    const total = squares[k] - 2 * crossed[k] - 2 * c * plain[k] + pulseSquares + 2 * c * pulseSum + known * c * c;
    if (total === 0) starts.push(d + 1);
  }
  return starts;
}

const n = data[0];
const starts = findPulse(data.slice(2, 2 + n), data.slice(2 + n, 2 + n + data[1]));
console.log(starts.length);
if (starts.length > 0) console.log(starts.join(" "));
