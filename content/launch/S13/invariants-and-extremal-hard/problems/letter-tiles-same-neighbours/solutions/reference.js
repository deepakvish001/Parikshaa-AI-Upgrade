const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 998244353;
// a * b modulo MOD without passing 2^53
function times(a, b) {
  return ((((a * (b >>> 16)) % MOD) * 65536) % MOD + a * (b & 65535)) % MOD;
}

const TOP = 200000;
const fact = [1], back = new Array(TOP + 1).fill(1);
for (let i = 1; i <= TOP; i++) fact.push(times(fact[i - 1], i));
let square = fact[TOP];
for (let e = MOD - 2; e > 0; e = Math.floor(e / 2)) {
  if (e % 2 === 1) back[TOP] = times(back[TOP], square);
  square = times(square, square);
}
for (let i = TOP; i > 0; i--) back[i - 1] = times(back[i], i);

// s uses the first k letters. Return the number of reachable strings modulo MOD.
function countRows(k, s) {
  const stack = [];
  for (const c of s) {
    if (stack.length > 1 && stack[stack.length - 2] === c) stack.pop();
    else stack.push(c);
  }
  const steps = s.length - 1, trips = (s.length - stack.length) / 2;
  let total = 0, power = 1, before = 0;
  for (let i = 0; i <= trips; i++) {
    const ways = times(times(fact[steps], back[i]), back[steps - i]);
    total = (total + times((ways - before + MOD) % MOD, power)) % MOD;
    before = ways;
    power = (power * (k - 1)) % MOD;
  }
  return total;
}

const out = [];
for (let q = 0; q < Number(data[0]); q++) out.push(countRows(Number(data[1 + 2 * q]), data[2 + 2 * q]));
console.log(out.join("\n"));
