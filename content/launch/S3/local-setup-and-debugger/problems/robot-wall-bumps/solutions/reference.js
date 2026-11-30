const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const rows = Number(data[0]);
const cols = Number(data[1]);
const g = data.slice(2, 2 + rows);
const cmds = data[3 + rows];
let r = 0;
let c = 0;
for (let i = 0; i < rows; i++) {
  const j = g[i].indexOf("S");
  if (j >= 0) {
    r = i;
    c = j;
  }
}
let bumps = 0;
for (let i = 0; i < cmds.length; i++) {
  const ch = cmds[i];
  let nr = r;
  let nc = c;
  if (ch === "U") nr--;
  else if (ch === "D") nr++;
  else if (ch === "L") nc--;
  else nc++;
  // In JavaScript g[-1] is undefined and g[r][cols] is undefined: no crash, just wrong moves.
  if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || g[nr][nc] === "#") bumps++;
  else {
    r = nr;
    c = nc;
  }
}
process.stdout.write(`${r + 1} ${c + 1} ${bumps}\n`);
