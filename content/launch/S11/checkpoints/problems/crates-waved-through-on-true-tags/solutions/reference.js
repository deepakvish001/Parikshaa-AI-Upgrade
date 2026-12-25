const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tags has n numbers. Return the number of ways modulo 1000000007.
function countWays(n, tags) {
  const mod = 1000000007;
  const ways = new Int32Array(2 * n + 2);
  let start = n;
  ways[start] = 1;
  let total = 1;
  for (const tag of tags) {
    const stay = start + tag < ways.length ? ways[start + tag] : 0;
    start--;
    if (stay) ways[start + tag] = (ways[start + tag] + stay) % mod;
    total = (total + stay) % mod;
  }
  return total;
}

console.log(String(countWays(data[0], data.slice(1, 1 + data[0]))));
