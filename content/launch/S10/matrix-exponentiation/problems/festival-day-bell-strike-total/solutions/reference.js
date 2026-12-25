const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
const dot = (row, col) => row.reduce((sum, v, k) => (sum + mulMod(v, col[k])) % MOD, 0);
const times = (x, y) => x.map((row) => y[0].map((_, j) => dot(row, y.map((line) => line[j]))));
function power(base, e) {
  let result = base.map((_, i) => base.map((__, j) => (i === j ? 1 : 0)));
  for (; e > 0n; e >>= 1n) {
    if (e & 1n) result = times(result, base);
    base = times(base, base);
  }
  return result;
}

// x, y, p, q are numbers; f, g, c are BigInt.
function festivalTotal(x, y, p, q, f, g, c) {
  const day = [[p % MOD, q % MOD], [1, 0]];
  const start = power(day, f - 1n);
  const jump = power(day, g);
  let step = [[...jump[0], 0, 0], [...jump[1], 0, 0], [1, 0, 1, 0], [0, 1, 0, 1]];
  let state = [...start.map((row) => dot(row, [y % MOD, x % MOD])), 0, 0];
  for (let e = c; e > 0n; e >>= 1n) {
    if (e & 1n) state = step.map((row) => dot(row, state));
    step = times(step, step);
  }
  return state[3];
}

const [x, y, p, q] = data.slice(0, 4).map(Number);
const [f, g, c] = data.slice(4, 7).map((v) => BigInt(v));
console.log(festivalTotal(x, y, p, q, f, g, c));
