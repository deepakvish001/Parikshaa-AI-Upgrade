const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// The set answers "is room r taken by anyone?" in O(1) on average.
const have = new Set(a);
let count = 0;
// Loop over the list, not the set: every student counts, so repeated rooms count again.
for (let i = 0; i < n; i++) {
  if (have.has(a[i] + 1)) count++;
}
process.stdout.write(count + "\n");
