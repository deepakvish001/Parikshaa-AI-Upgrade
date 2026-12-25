const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = 998244353;

function subsetSums(v, sign) {
  for (let h = 1; h < v.length; h *= 2)
    for (let s = 0; s < v.length; s += 2 * h)
      for (let j = s; j < s + h; j++) v[j + h] = (v[j + h] + sign * v[j]) % M;
}

// a[t], b[u] are the stall counts. Return the 2^k totals modulo 998244353.
function fairSplit(k, d, a, b) {
  const size = 1 << k;
  const bits = new Int32Array(size);
  for (let s = 1; s < size; s++) bits[s] = bits[s >> 1] + (s & 1);
  const make = () => Array.from({ length: k + 1 }, () => new Float64Array(size));
  const f = make();
  const g = make();
  const total = make();
  for (let s = 0; s < size; s++) {
    f[bits[s]][s] = a[s];
    g[bits[s]][s] = b[s];
  }
  for (let r = 0; r <= k; r++) {
    subsetSums(f[r], 1);
    subsetSums(g[r], 1);
  }
  for (let i = 0; i <= k; i++)
    for (let j = 0; i + j <= k; j++)
      if (Math.abs(i - j) <= d)
        for (let s = 0; s < size; s++) total[i + j][s] = (total[i + j][s] + ((f[i][s] * g[j][s]) % M)) % M;
  const result = new Array(size).fill(0);
  for (let r = 0; r <= k; r++) {
    subsetSums(total[r], -1);
    for (let s = 0; s < size; s++)
      if (bits[s] === r) result[s] = (total[r][s] + M) % M;
  }
  return result;
}

const k = data[0];
const d = data[1];
const n = 1 << k;
console.log(fairSplit(k, d, data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
