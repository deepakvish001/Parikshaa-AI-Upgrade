const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
const n = Number(data[0]);
const g = data.slice(1, 1 + n);
// A quarter turn sends (i, j) to (j, n - 1 - i): the squares fall into groups of 4.
// Repaint the minority of each group. Each group is counted from all 4 of its squares.
let total = 0;
for (let i = 0; i < n; i++)
  for (let j = 0; j < n; j++) {
    const ones = (g[i][j] === "1") + (g[j][n - 1 - i] === "1") +
      (g[n - 1 - i][n - 1 - j] === "1") + (g[n - 1 - j][i] === "1");
    total += Math.min(ones, 4 - ones);
  }
process.stdout.write(String(total / 4) + "\n");
