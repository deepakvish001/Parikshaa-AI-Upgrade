const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;

// (a * b) % M without leaving the exact range of numbers.
function times(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
}

function power(base, exp) {
  let result = 1;
  while (exp > 0) {
    if (exp % 2 === 1) result = times(result, base);
    base = times(base, base);
    exp = Math.floor(exp / 2);
  }
  return result;
}

// Return the chance of exactly s new balls out after k draws, modulo M.
function newBallChance(n, r, k, s) {
  if (s > k) return 0;
  const stay = [];
  const take = [];
  const dp = new Array(s + 1).fill(0);
  for (let x = 0; x <= s; x++) {
    const inverse = power(n - x, M - 2);
    stay.push(times(n - r, inverse));
    take.push(times(r - x, inverse));
  }
  dp[0] = 1;
  for (let draw = 0; draw < k; draw++) {
    for (let x = Math.min(s, draw + 1); x > 0; x--) {
      dp[x] = (times(dp[x], stay[x]) + times(dp[x - 1], take[x - 1])) % M;
    }
    dp[0] = times(dp[0], stay[0]);
  }
  return dp[s];
}

console.log(String(newBallChance(data[0], data[1], data[2], data[3])));
