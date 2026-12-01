const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Every cell of every row: count the trees.
function countHash(g) {
  let total = 0;
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[r].length; c++) if (g[r][c] === "#") total++;
  return total;
}

// bestCount starts at -1, so row 0 always becomes the first best. Strict > keeps the first row on a tie.
function bestRow(g) {
  let best = 0;
  let bestCount = -1;
  for (let r = 0; r < g.length; r++) {
    let cnt = 0;
    for (let c = 0; c < g[r].length; c++) if (g[r][c] === "#") cnt++;
    if (cnt > bestCount) {
      bestCount = cnt;
      best = r;
    }
  }
  return best + 1;
}

const n = Number(data[0]);
const g = data.slice(2, 2 + n);
process.stdout.write(countHash(g) + " " + bestRow(g) + "\n");
