const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let tri = [];
let lastRow = 0;

// need is what the numbers from this cell to the bottom must add up to.
function ways(row, col, need) {
  const leftOver = need - tri[row][col];
  // Base case: the bottom row. The path ends here, so it counts only if nothing is left over.
  if (row === lastRow) return leftOver === 0 ? 1 : 0;
  // Leap of faith: each call counts the paths from one lower neighbour that use up leftOver.
  return ways(row + 1, col, leftOver) + ways(row + 1, col + 1, leftOver);
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const r = Number(data[pos]);
  const s = Number(data[pos + 1]);
  pos += 2;
  tri = [];
  for (let i = 1; i <= r; i++) {
    tri.push(data.slice(pos, pos + i).map(Number));
    pos += i;
  }
  lastRow = r - 1;
  out.push(String(ways(0, 0, s)));
}
process.stdout.write(out.join("\n") + "\n");
