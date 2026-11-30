const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

function placeQueens(r, n, colOf, colUsed, d1, d2, first) {
  // Base case: a queen stands in every row, and each one was checked when it was placed.
  if (r === n) {
    // Columns are tried from left to right, so the first board found is the first in dictionary order.
    if (first.length === 0) first.push(...colOf);
    return 1;
  }
  let ways = 0;
  for (let c = 0; c < n; c++) {
    // Check at once: the column, the r + c diagonal, and the r - c diagonal (shifted by n - 1).
    if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;
    colOf[r] = c;
    colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;
    ways += placeQueens(r + 1, n, colOf, colUsed, d1, d2, first);
    colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false; // backtrack
  }
  return ways;
}

const t = data[0];
const out = [];
for (let q = 0; q < t; q++) {
  const n = data[1 + q];
  const first = [];
  const m = 2 * n - 1;
  const count = placeQueens(0, n, new Array(n).fill(0), new Array(n).fill(false), new Array(m).fill(false),
    new Array(m).fill(false), first);
  out.push(String(count));
  out.push(first.length ? first.map((c) => c + 1).join(" ") : "none");
}
process.stdout.write(out.join("\n") + "\n");
