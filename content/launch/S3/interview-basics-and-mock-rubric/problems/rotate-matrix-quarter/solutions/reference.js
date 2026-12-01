const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let g = data.slice(3, 3 + n);
const cmds = data[3 + n];
let turn = 0;
for (let k = 0; k < cmds.length; k++) turn = (turn + (cmds[k] === "R" ? 1 : 3)) % 4;
// A clockwise quarter turn: row i of the result is column i, read from the bottom up.
for (let t = 0; t < turn; t++) {
  const rows = g.length;
  const cols = g[0].length;
  const res = [];
  for (let i = 0; i < cols; i++) {
    const chars = new Array(rows);
    for (let j = 0; j < rows; j++) chars[j] = g[rows - 1 - j][i];
    res.push(chars.join(""));
  }
  g = res;
}
process.stdout.write(g.join("\n") + "\n");
