const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 998244353;

// product modulo MOD without losing digits
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}


// Return one score modulo 998244353 for every pair [l, r] of BigInts.
function seasonScores(k, points, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
