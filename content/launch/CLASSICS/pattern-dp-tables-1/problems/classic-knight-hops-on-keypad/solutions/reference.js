const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of codes of n digits, modulo 1000000007.
function countCodes(n) {
  const mod = 1000000007;
  const jumps = [[4, 6], [6, 8], [7, 9], [4, 8], [0, 3, 9], [], [0, 1, 7], [2, 6], [1, 3], [2, 4]];
  let ways = new Array(10).fill(1);
  for (let length = 2; length <= n; length++) {
    const fresh = new Array(10).fill(0);
    for (let d = 0; d < 10; d++) {
      let sum = 0;
      for (const x of jumps[d]) sum += ways[x];
      fresh[d] = sum % mod;
    }
    ways = fresh;
  }
  return ways.reduce((a, b) => a + b, 0) % mod;
}

console.log(countCodes(data[0]));
