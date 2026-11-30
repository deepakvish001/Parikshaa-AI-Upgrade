// Read all of stdin and cut it into lines. The total stays below 2^53, so plain numbers are exact.
const lines = require("fs").readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const points = lines[1].split(" ").filter(Boolean).map(Number);
let total = 0;
let best = 0;
for (let i = 0; i < n; i++) {
  total += points[i];
  if (points[i] > best) best = points[i];
}
const name = lines[2].replace(/\r$/, "");
process.stdout.write(`${name}\n${total} ${best}\n`);
