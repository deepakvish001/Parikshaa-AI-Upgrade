const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
const dot = (row, col) => row.reduce((sum, v, k) => (sum + mulMod(v, col[k])) % MOD, 0);
const times = (x, y) => x.map((row) => y[0].map((_, j) => dot(row, y.map((line) => line[j]))));

// n is a BigInt; c1, c2, c3 are numbers.
function countBorders(n, c1, c2, c3) {
  const pair12 = mulMod(c1 % MOD, c2 % MOD);
  const first = [[c1, 0, 0], [0, c2, 0], [pair12, pair12, c3]];
  if (n <= 3n) return (first[Number(n) - 1][0] + first[Number(n) - 1][1] + first[Number(n) - 1][2]) % MOD;
  const colours = [c1, c2, c3];
  let step = Array.from({ length: 9 }, () => new Array(9).fill(0));
  for (let last = 0; last < 3; last++)
    for (let other = 0; other < 3; other++) if (other !== last) step[last][3 * last + other] = colours[last];
  for (let i = 0; i < 6; i++) step[3 + i][i] = 1;
  let state = [...first[2], ...first[1], ...first[0]];
  for (let e = n - 3n; e > 0n; e >>= 1n) {
    if (e & 1n) state = step.map((row) => dot(row, state));
    step = times(step, step);
  }
  return (state[0] + state[1] + state[2]) % MOD;
}

console.log(countBorders(BigInt(data[0]), Number(data[1]), Number(data[2]), Number(data[3])));
