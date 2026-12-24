const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countCrossings(field, lo, hi) {
  const n = field.length;
  const mod = 1000000007;
  const sums = new Array(n + 1).fill(0);
  sums[1] = 1;
  let ways = 1;
  for (let i = 1; i < n; i++) {
    ways = 0;
    if (field[i] === "." && i >= lo) ways = (sums[i - lo + 1] - sums[Math.max(0, i - hi)] + mod) % mod;
    sums[i + 1] = (sums[i] + ways) % mod;
  }
  return ways;
}

console.log(countCrossings(data[2], Number(data[0]), Number(data[1])));
