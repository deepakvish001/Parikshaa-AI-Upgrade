const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the index of the largest value in a[i ..], the first one on a tie. Use recursion (no loop).
// Base case: i == n - 1, only a[i] is left. Recursive case: compare a[i] with the best of a[i + 1 ..].
function bestIndexFrom(a, i) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const a = [];
for (let k = 0; k < n; k++) a.push(Number(data[1 + k]));
const idx = bestIndexFrom(a, 0);
process.stdout.write(a[idx] + " " + idx + "\n");
