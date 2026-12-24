const [n, lo, hi] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function garlandWays(n, lo, hi) {
  const M = 1000000007;
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  let window = 0;
  for (let i = 1; i <= n; i++) {
    if (i >= lo) window = (window + ways[i - lo]) % M;
    if (i > hi) window = (window - ways[i - hi - 1] + M) % M;
    ways[i] = window;
  }
  return ways[n];
}

console.log(garlandWays(n, lo, hi));
