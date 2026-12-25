const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;
const mulmod = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;
function freshMessages(lengths, T) {
  const step = Array.from({ length: 10 }, () => new Array(10).fill(0));
  for (const len of lengths) step[0][len - 1]++;
  for (let i = 1; i < 10; i++) step[i][i - 1] = 1;
  const powers = [step];
  while (Math.pow(2, powers.length) <= T) {
    const a = powers[powers.length - 1];
    powers.push(a.map((row) => row.map((_, j) => row.reduce((s, x, m) => (s + mulmod(x, a[m][j])) % MOD, 0))));
  }
  const allMessages = (t) => {
    let state = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (let bit = 0; t > 0; t = Math.floor(t / 2), bit++) {
      if (t % 2 === 1) state = powers[bit].map((row) => row.reduce((s, x, j) => (s + mulmod(x, state[j])) % MOD, 0));
    }
    return state[0];
  };
  let divisors = [[1, 1]];
  let rest = T;
  for (let p = 2; p <= rest; p++) {
    if (p * p > rest) p = rest;
    if (rest % p !== 0) continue;
    divisors = divisors.concat(divisors.map(([d, s]) => [d * p, -s]));
    while (rest % p === 0) rest /= p;
  }
  let total = 0;
  for (const [d, s] of divisors) total = (total + s * allMessages(T / d) + MOD) % MOD;
  return total;
}

console.log(String(freshMessages(data.slice(2, 2 + data[0]), data[1])));
