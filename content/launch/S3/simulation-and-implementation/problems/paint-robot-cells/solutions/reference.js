const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);
let r = Number(data[2]) - 1;
let c = Number(data[3]) - 1;
const grid = data.slice(4, 4 + n);
const cmds = data[4 + n];
// Edge first, then the pot: grid[nr] is read only for a row inside the courtyard.
const canEnter = (nr, nc) => nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] === ".";
const painted = new Uint8Array(n * m);
painted[r * m + c] = 1;
let count = 1;
for (let k = 0; k < cmds.length; k++) {
  const ch = cmds[k];
  let nr = r;
  let nc = c;
  if (ch === "U") nr--;
  else if (ch === "D") nr++;
  else if (ch === "L") nc--;
  else nc++;
  if (canEnter(nr, nc)) {
    r = nr;
    c = nc;
    if (!painted[r * m + c]) {
      painted[r * m + c] = 1;
      count++;
    }
  }
}
process.stdout.write(`${count}\n${r + 1} ${c + 1}\n`);
