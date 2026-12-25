const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
const choose = [];

function mulmod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function ways(places, left) {
  const f = new Array(places + 1).fill(0);
  f[0] = 1;
  for (const cap of left) {
    for (let have = places; have > 0; have--) {
      let total = f[have];
      for (let j = 1; j <= Math.min(cap, have); j++) total = (total + mulmod(f[have - j], choose[have][j])) % MOD;
      f[have] = total;
    }
  }
  return f;
}

// n is N as a string, stock has 10 values. Return the count modulo 1000000007.
function countSettable(n, stock) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
