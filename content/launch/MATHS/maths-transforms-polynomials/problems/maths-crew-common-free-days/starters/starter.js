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

// Return the m + 1 counts modulo 998244353.
function crewCounts(m, k, free, senior) {
  // TODO: your code here
  return new Array(m + 1).fill(0);
}

// read the input, solve, print
