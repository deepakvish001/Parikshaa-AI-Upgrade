const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;

// product modulo MOD without losing digits
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function transform(a) {
  for (let h = 1; h < a.length; h *= 2)
    for (let i = 0; i < a.length; i += 2 * h)
      for (let j = i; j < i + h; j++) {
        const u = a[j], v = a[j + h];
        a[j] = (u + v) % MOD;
        a[j + h] = (u - v + MOD) % MOD;
      }
}

// Return the 2^m counts modulo 998244353.
function stampCounts(m, k, code) {
  // TODO: your code here
  return new Array(1 << m).fill(0);
}

// read the input, solve, print
