const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
const dot = (row, col) => row.reduce((sum, v, k) => (sum + mulMod(v, col[k])) % MOD, 0);
const times = (x, y) => x.map((row) => y[0].map((_, j) => dot(row, y.map((line) => line[j]))));

// n is a BigInt; the other arguments are numbers.
function totalArea(n, a, b, p, q) {
  [a, b, p, q] = [a % MOD, b % MOD, p % MOD, q % MOD];
  if (n === 1n) return mulMod(a, a);
  const pp = mulMod(p, p);
  const qq = mulMod(q, q);
  const cross = mulMod((2 * p) % MOD, q);
  let step = [[pp, qq, cross, 0], [1, 0, 0, 0], [p, 0, q, 0], [pp, qq, cross, 1]];
  let state = [mulMod(b, b), mulMod(a, a), mulMod(a, b), (mulMod(a, a) + mulMod(b, b)) % MOD];
  for (let e = n - 2n; e > 0n; e >>= 1n) {
    if (e & 1n) state = step.map((row) => dot(row, state));
    step = times(step, step);
  }
  return state[3];
}

console.log(totalArea(BigInt(data[0]), ...data.slice(1).map(Number)));
