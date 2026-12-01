const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]);
const s = data[1];
// key = (x + OFF) * M + (y + OFF) stays under 1.7 * 10^11, exact in a JavaScript number.
const OFF = 200000, M = 400001;
let x = 0, y = 0;
const seen = new Set([(x + OFF) * M + (y + OFF)]); // the start counts
let ans = -1;
for (let i = 0; i < n; i++) {
  const c = s[i];
  if (c === "U") y++;
  else if (c === "D") y--;
  else if (c === "L") x--;
  else x++;
  const key = (x + OFF) * M + (y + OFF);
  // Check first, then add: the new tile must not find itself.
  if (seen.has(key)) {
    ans = i + 1;
    break;
  }
  seen.add(key);
}
process.stdout.write(ans + "\n");
