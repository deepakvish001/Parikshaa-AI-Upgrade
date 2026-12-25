const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (a, b) => {
  let r = (Math.imul(a, b) - Math.imul(Math.floor((a * b) / MOD), MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
};
const times = (x, y) => x.map((row) => {
  const out = new Array(y[0].length).fill(0);
  for (let k = 0; k < y.length; k++) {
    if (row[k] === 0) continue;
    for (let j = 0; j < out.length; j++) out[j] = (out[j] + mulMod(row[k], y[k][j])) % MOD;
  }
  return out;
});
const power = (base, e) => {
  let result = base.map((_, i) => base.map((__, j) => (i === j ? 1 : 0)));
  for (; e > 0n; e >>= 1n) {
    if (e & 1n) result = times(result, base);
    base = times(base, base);
  }
  return result;
};

// paths holds [u, v, w] with beds numbered from 1; n and m are BigInts.
function bellWalks(k, paths, n, m) {
  const size = 5 * k;
  const step = Array.from({ length: size }, () => new Array(size).fill(0));
  for (const [u, v, w] of paths) step[u - 1][(w - 1) * k + v - 1] += 1;
  for (let i = k; i < size; i++) step[i][i - k] = 1;
  const block = (x) => x.slice(0, k).map((row) => row.slice(0, k));
  const period = block(power(step, m));
  const rest = block(power(step, n % m));
  return times(power(period, n / m), rest)[0][k - 1];
}

const k = Number(data[0]);
const e = Number(data[1]);
const paths = Array.from({ length: e }, (_, i) => data.slice(4 + 3 * i, 7 + 3 * i).map(Number));
console.log(bellWalks(k, paths, BigInt(data[2]), BigInt(data[3])));
