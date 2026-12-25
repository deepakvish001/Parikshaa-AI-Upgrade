const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

const mulMod = (x, y) => (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
const ones = (mask) => mask.toString(2).split("1").length - 1;
function times(x, y) {
  return x.map((row) => {
    const out = new Array(row.length).fill(0);
    for (let k = 0; k < row.length; k++) {
      if (row[k] === 0) continue;
      for (let j = 0; j < row.length; j++) out[j] = (out[j] + mulMod(row[k], y[k][j])) % MOD;
    }
    return out;
  });
}

// n is a BigInt; k and m are numbers.
function countCalendars(n, k, m) {
  const states = [];
  for (let mask = 0; mask < 1 << (k - 1); mask++) if (ones(mask) <= m) states.push(mask);
  let step = states.map(() => new Array(states.length).fill(0));
  states.forEach((mask, a) => {
    for (let day = 0; day < 2; day++) {
      if (ones(mask) + day <= m) step[states.indexOf(((mask << 1) | day) & ((1 << (k - 1)) - 1))][a]++;
    }
  });
  let now = states.map((_, i) => (i === 0 ? 1 : 0));
  for (let e = n; e > 0n; e >>= 1n) {
    if (e & 1n) now = step.map((row) => row.reduce((sum, v, j) => (sum + mulMod(v, now[j])) % MOD, 0));
    step = times(step, step);
  }
  return now.reduce((sum, v) => (sum + v) % MOD, 0);
}

console.log(countCalendars(BigInt(data[0]), Number(data[1]), Number(data[2])));
