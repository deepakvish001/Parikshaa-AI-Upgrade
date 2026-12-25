const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countWays(grid) {
  const m = grid[0].length;
  const ways = new Array(m).fill(0);
  ways[0] = 1;
  for (const row of grid) {
    for (let c = 0; c < m; c++) {
      if (row[c] === "#") ways[c] = 0;
      else if (c > 0) ways[c] = (ways[c] + ways[c - 1]) % 1000000007;
    }
  }
  return ways[m - 1];
}

console.log(countWays(data.slice(2)));
