const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countWays(s, t) {
  const mod = 1000000007;
  const m = t.length;
  const ways = new Array(m + 1).fill(0);
  ways[0] = 1;
  for (const c of s) {
    for (let j = m; j >= 1; j--) if (t[j - 1] === c) ways[j] = (ways[j] + ways[j - 1]) % mod;
  }
  return ways[m];
}

console.log(countWays(words[0], words[1]));
