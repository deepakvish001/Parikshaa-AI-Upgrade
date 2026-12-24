const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countWalls(n, L) {
  const mod = 1000000007;
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (let i = 1; i <= n; i++) {
    let total = ways[i - 1];
    if (i === L) total += 1;
    else if (i > L) total += ways[i - L - 1];
    ways[i] = total % mod;
  }
  return ways[n];
}

console.log(countWalls(data[0], data[1]));
