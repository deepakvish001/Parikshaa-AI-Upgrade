const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countWays(n, x, note) {
  const mod = 1000000007;
  const ways = new Array(x + 1).fill(0);
  ways[0] = 1;
  for (const v of note) {
    for (let s = v; s <= x; s++) ways[s] = (ways[s] + ways[s - v]) % mod;
  }
  return ways[x];
}

console.log(countWays(data[0], data[1], data.slice(2)));
