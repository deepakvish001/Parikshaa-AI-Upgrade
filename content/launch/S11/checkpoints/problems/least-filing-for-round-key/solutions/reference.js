const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function transform(re, im, wr, wi) {
  const size = re.length;
  for (let i = 1, j = 0; i < size; i++) {
    let bit = size >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j |= bit;
    if (i < j) {
      let t = re[i];
      re[i] = re[j];
      re[j] = t;
      t = im[i];
      im[i] = im[j];
      im[j] = t;
    }
  }
  for (let half = 1; half < size; half *= 2)
    for (let s = 0; s < size; s += 2 * half)
      for (let k = 0; k < half; k++) {
        const lo = s + k, hi = lo + half;
        const tr = re[hi] * wr[half + k] - im[hi] * wi[half + k];
        const ti = re[hi] * wi[half + k] + im[hi] * wr[half + k];
        re[hi] = re[lo] - tr;
        im[hi] = im[lo] - ti;
        re[lo] += tr;
        im[lo] += ti;
      }
}

// a[j] is the height of tooth j, b[i] the limit of hole i. Return [least work, smallest turn, number of turns].
function bestTurn(n, a, b) {
  let size = 1;
  while (size < 2 * n) size *= 2;
  const wr = new Float64Array(size), wi = new Float64Array(size);
  const sr = new Float64Array(size), si = new Float64Array(size);
  for (let half = 1; half < size; half *= 2)
    for (let k = 0; k < half; k++) {
      wr[half + k] = Math.cos((Math.PI * k) / half);
      wi[half + k] = Math.sin((Math.PI * k) / half);
    }
  for (let v = 1; v <= 8; v++) {
    const re = new Float64Array(size), im = new Float64Array(size);
    for (let i = 0; i < n; i++) {
      re[i] = a[i] >= v ? 1 : 0;
      im[i] = b[n - 1 - i] < v ? 1 : 0;
    }
    transform(re, im, wr, wi);
    for (let k = 0; k < size; k++) {
      const other = (size - k) & (size - 1);
      const pr = re[k], pi = im[k], qr = re[other], qi = -im[other];
      const dr = pr * pr - pi * pi - (qr * qr - qi * qi);
      const di = 2 * pr * pi - 2 * qr * qi;
      sr[k] += di * 0.25;
      si[k] -= dr * 0.25;
    }
  }
  for (let k = 0; k < size; k++) si[k] = -si[k];
  transform(sr, si, wr, wi);
  let best = Infinity, first = 0, times = 0;
  for (let r = 0; r < n; r++) {
    const work = Math.round((sr[n - 1 + r] + (r > 0 ? sr[r - 1] : 0)) / size);
    if (work < best) {
      best = work;
      first = r;
      times = 1;
    } else if (work === best) {
      times++;
    }
  }
  return [best, first, times];
}

const n = data[0];
console.log(bestTurn(n, data.slice(1, 1 + n), data.slice(1 + n, 1 + 2 * n)).join(" "));
