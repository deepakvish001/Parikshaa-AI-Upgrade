const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;

// a * b modulo MOD without passing 2^53
function times(a, b) {
  return ((((a * (b >>> 16)) % MOD) * 65536) % MOD + a * (b & 65535)) % MOD;
}

// state has 0 and 1, note has 0, 1 and ?. Return the total number of moves modulo MOD.
function totalMoves(state, note) {
  const n = state.length;
  const bits = new Array(n).fill(0);
  let carry = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (state[i] === "1") carry ^= 1;
    bits[i] = carry;
  }
  // one[i]: 2^i times the choices below bit i; low0, low1: the sum of the lower parts when bit i is 0 or 1
  const ways = [1], low0 = [0], low1 = [0], here = [0], one = [];
  let power = 1;
  for (let i = 0; i < n; i++) {
    here.push((here[i] + bits[i] * power) % MOD);
    one.push((low1[i] + times(power, ways[i])) % MOD);
    const zero = low0[i];
    if (note[i] === "?") {
      ways.push((ways[i] * 2) % MOD);
      low0.push((zero + one[i]) % MOD);
      low1.push(low0[i + 1]);
    } else {
      ways.push(ways[i]);
      low0.push(note[i] === "1" ? one[i] : zero);
      low1.push(note[i] === "1" ? zero : one[i]);
    }
    power = (power * 2) % MOD;
  }
  let total = 0;
  for (let i = n - 1; i >= 0; i--) {
    const clash = note[i] !== "?" && note[i] !== state[i];
    if (clash || note[i] === "?") {
      const mine = times(here[i + 1], ways[i]);
      if (bits[i] === 0) total += one[i] - mine;
      else total += mine - low0[i];
    }
    if (clash) break;
  }
  total %= MOD;
  return total < 0 ? total + MOD : total;
}

const out = [];
for (let q = 0; q < Number(data[0]); q++) out.push(totalMoves(data[1 + 2 * q], data[2 + 2 * q]));
console.log(out.join("\n"));
