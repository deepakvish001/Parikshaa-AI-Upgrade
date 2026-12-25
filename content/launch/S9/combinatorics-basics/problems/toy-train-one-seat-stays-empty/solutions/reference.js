const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function times(x, y) {
  return (((x * (y >>> 16)) % MOD) * 65536 + x * (y & 65535)) % MOD;
}

function power(base, e) {
  let result = 1;
  base %= MOD;
  while (e > 0) {
    if (e & 1) result = times(result, base);
    base = times(base, base);
    e >>>= 1;
  }
  return result;
}

function part(seats, kids) {
  if (kids === 0) return 1;
  return times((seats + 1 - kids + MOD) % MOD, power(seats + 1, kids - 1));
}

// Return the number of favourite lists (mod MOD) that seat everyone and leave seat x empty.
function countLists(s, c, x) {
  const front = x - 1;
  const back = s - x;
  const low = Math.max(0, c - back);
  const high = Math.min(c, front);
  if (low > high) return 0;
  const inv = new Int32Array(high + 2);
  inv[1] = 1;
  for (let i = 2; i <= high; i++) inv[i] = MOD - times(Math.floor(MOD / i), inv[MOD % i]);
  let ways = 1;
  let total = 0;
  for (let j = 0; j <= high; j++) {
    if (j) ways = times(times(ways, c - j + 1), inv[j]);
    if (j >= low) total = (total + times(times(ways, part(front, j)), part(back, c - j))) % MOD;
  }
  return total;
}

console.log(countLists(data[0], data[1], data[2]));
