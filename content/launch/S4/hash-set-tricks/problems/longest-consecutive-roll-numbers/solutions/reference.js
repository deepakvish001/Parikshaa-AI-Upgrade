const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// The set keeps each roll number once, and "is r there?" costs O(1) on average.
const have = new Set();
for (let i = 1; i <= n; i++) have.add(Number(data[i]));
let best = 0;
// Loop over the set, not the list: a repeated roll number must not be counted twice.
for (const x of have) {
  // x starts a run only when x - 1 is missing.
  if (!have.has(x - 1)) {
    let y = x;
    while (have.has(y + 1)) y++;
    best = Math.max(best, y - x + 1);
  }
}
process.stdout.write(best + "\n");
