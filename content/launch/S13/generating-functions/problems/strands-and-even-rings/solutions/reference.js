const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

// Return the number of displays of n beads, modulo MOD.
function countDisplays(n, s, r) {
  const half = (MOD + 1) / 2;
  const hs = mul(s, half);
  const hr = mul(r, half);
  const both = (hs + hr) % MOD;
  const ways = new Int32Array(n + 5); // ways[m + 4] is the answer for m beads
  ways[4] = 1;
  for (let m = 0; m < n; m++) {
    const f2 = m < 2 ? 0 : (m * (m - 1)) % MOD;
    const f3 = m < 3 ? 0 : mul(f2, m - 2);
    const f4 = m < 4 ? 0 : mul(f3, m - 3);
    const add = mul(m + s, ways[m + 4]) + mul(f2, ways[m + 3]) + mul(mul(f3, both), ways[m + 1]);
    const take = mul(mul(f2, (m + MOD - 2 + hs) % MOD), ways[m + 2]) + mul(mul(f4, hr), ways[m]);
    ways[m + 5] = (add - take + 2 * MOD) % MOD;
  }
  return ways[n + 4];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(countDisplays(data[0], data[1], data[2]));
