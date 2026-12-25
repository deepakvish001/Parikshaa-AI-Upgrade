const s = require("fs").readFileSync(0, "utf8").trim();
const MOD = 998244353;

// Return the number of different non-empty subsequences of s, modulo MOD.
function countLeftovers(s) {
  const ends = new Array(26).fill(0);
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    const fresh = (total + 1) % MOD;
    total = (total + fresh - ends[c] + MOD) % MOD;
    ends[c] = fresh;
  }
  return total;
}

console.log(String(countLeftovers(s)));
