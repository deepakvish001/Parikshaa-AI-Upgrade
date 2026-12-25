const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
function power(base, exponent) {
  const m = BigInt(MOD);
  let result = 1n, b = BigInt(base) % m;
  for (let e = exponent; e > 0n; e >>= 1n) {
    if (e & 1n) result = (result * b) % m;
    b = (b * b) % m;
  }
  return result;
}

// types[i] is the list of jumps of type i; r is a BigInt.
function firstWins(n, r, types) {
  // state: the numbers of the next stones in base 5, the nearest one in the lowest digit
  const size = 625, shift = [0, 1, 5, 25, 125];
  let cnt = new Array(size).fill(0), front = new Array(8).fill(0);
  cnt[0] = 1;
  for (let behind = 0; behind < n; behind++) {
    const after = new Array(size).fill(0);
    front = new Array(8).fill(0);
    for (let state = 0; state < size; state++) {
      if (cnt[state] === 0) continue;
      for (const jumps of types) {
        let reached = 0;
        for (const j of jumps) {
          if (j <= behind) reached |= 1 << (Math.floor(state / shift[j]) % 5);
        }
        let g = 0;
        while ((reached >> g) & 1) g++;
        const to = (state * 5 + g) % size;
        after[to] = (after[to] + cnt[state]) % MOD;
        front[g] = (front[g] + cnt[state]) % MOD;
      }
    }
    cnt = after;
  }
  const m = BigInt(MOD);
  let everything = 0n, zero = 0n;
  for (let x = 0; x < 8; x++) {
    let value = 0;
    for (let g = 0; g < 8; g++) {
      const both = g & x;
      const odd = (both ^ (both >> 1) ^ (both >> 2)) & 1;
      value += odd ? MOD - front[g] : front[g];
    }
    const lanes = power(value, r);
    if (x === 0) everything = lanes;
    zero = (zero + lanes) % m;
  }
  const answer = (everything - ((zero * power(8, m - 2n)) % m) + m) % m;
  return Number(answer);
}

const n = Number(data[0]), r = BigInt(data[1]), t = Number(data[2]);
const types = [];
let at = 3;
for (let i = 0; i < t; i++) {
  const c = Number(data[at]);
  types.push(data.slice(at + 1, at + 1 + c).map(Number));
  at += 1 + c;
}
console.log(firstWins(n, r, types));
