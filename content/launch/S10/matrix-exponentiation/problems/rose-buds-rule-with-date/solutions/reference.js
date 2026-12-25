const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
const dot = (row, col) => row.reduce((sum, v, k) => (sum + mulMod(v, col[k])) % MOD, 0);
const times = (x, y) => x.map((row) => y[0].map((_, j) => dot(row, y.map((line) => line[j]))));

// n is a BigInt; the other arguments are numbers.
function budsOnDay(n, a, b, p, q, r, s) {
  if (n === 1n) return a % MOD;
  let step = [[p % MOD, q % MOD, r % MOD, (r + s) % MOD], [1, 0, 0, 0], [0, 0, 1, 1], [0, 0, 0, 1]];
  let state = [b % MOD, a % MOD, 2, 1];
  for (let e = n - 2n; e > 0n; e >>= 1n) {
    if (e & 1n) state = step.map((row) => dot(row, state));
    step = times(step, step);
  }
  return state[0];
}

console.log(budsOnDay(BigInt(data[0]), ...data.slice(1).map(Number)));
