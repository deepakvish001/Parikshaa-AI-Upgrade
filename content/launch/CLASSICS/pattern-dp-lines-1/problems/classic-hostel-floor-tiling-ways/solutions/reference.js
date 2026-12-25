const n = Number(require("fs").readFileSync(0, "utf8").trim());
const MOD = 998244353;

// Return the number of tilings of a 2 x n board, modulo MOD.
function countLayouts(n) {
  let before = 1, last = 1, half = 0;
  for (let i = 2; i <= n; i++) {
    const nextHalf = (half + before) % MOD;
    const next = (last + before + 2 * half) % MOD;
    half = nextHalf;
    before = last;
    last = next;
  }
  return last;
}

console.log(String(countLayouts(n)));
