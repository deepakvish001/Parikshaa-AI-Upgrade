const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// g has n rows and m columns. Return a NEW grid with m rows and n columns:
// g turned 90 degrees to the right (clockwise).
function rotateClockwise(g) {
  const n = g.length;
  const m = g[0].length;
  const res = [];
  for (let i = 0; i < m; i++) res.push(new Array(n).fill(0));
  // TODO: your code here
  return res;
}

const n = Number(data[0]);
const m = Number(data[1]);
const g = [];
let k = 2;
for (let r = 0; r < n; r++) {
  const row = new Array(m);
  for (let c = 0; c < m; c++) row[c] = Number(data[k++]);
  g.push(row);
}
const res = rotateClockwise(g);
process.stdout.write(res.map((row) => row.join(" ")).join("\n") + "\n");
