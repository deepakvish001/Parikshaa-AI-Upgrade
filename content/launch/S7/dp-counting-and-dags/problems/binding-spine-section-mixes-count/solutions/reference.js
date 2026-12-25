const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t holds the thickness of each kind. Return the number of mixes mod 1000000007.
function countMixes(w, t) {
  const dp = new Array(w + 1).fill(0);
  dp[0] = 1;
  for (const size of t) {
    for (let x = size; x <= w; x++) dp[x] = (dp[x] + dp[x - size]) % 1000000007;
  }
  return dp[w];
}

console.log(countMixes(data[0], data.slice(2)));
