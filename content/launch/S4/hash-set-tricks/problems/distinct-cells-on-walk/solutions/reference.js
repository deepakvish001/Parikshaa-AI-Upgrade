const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]);
const s = data[1];
// key = (x + OFF) * M + (y + OFF) stays under 1.7 * 10^11, far inside the exact range of a
// JavaScript number (2^53), so a plain number works as the key of a cell.
const OFF = 200000, M = 400001;
let x = 0, y = 0;
const seen = new Set();
seen.add((x + OFF) * M + (y + OFF)); // the start counts as visited
for (let i = 0; i < n; i++) {
  const c = s[i];
  if (c === "U") y++;
  else if (c === "D") y--;
  else if (c === "L") x--;
  else x++;
  seen.add((x + OFF) * M + (y + OFF));
}
process.stdout.write(seen.size + "\n");
