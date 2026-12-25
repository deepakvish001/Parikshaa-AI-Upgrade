const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gcdOf(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

function inverseOf(a, m) {
  let old = a % m, cur = m, x = 1, y = 0;
  while (cur) {
    const q = Math.floor(old / cur);
    [old, cur] = [cur, old - q * cur];
    [x, y] = [y, x - q * y];
  }
  return ((x % m) + m) % m;
}

// Return the earliest handover minute, or -1. The answer can pass 2^53, so return a BigInt or -1.
function firstHandover(s, a, t, b, d) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
