const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function payWays(values, amount) {
  const ways = new Array(amount + 1).fill(0);
  ways[0] = 1;
  for (const v of values) {
    for (let s = amount; s >= v; s--) {
      let total = ways[s] + ways[s - v];
      if (s >= 2 * v) total += ways[s - 2 * v];
      ways[s] = total % 1000000007;
    }
  }
  return ways[amount];
}

console.log(payWays(data.slice(2), data[1]));
