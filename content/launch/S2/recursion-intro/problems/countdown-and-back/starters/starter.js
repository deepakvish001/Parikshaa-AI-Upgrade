const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const out = []; // the step numbers called, in order

// Add n, n - 1, ..., 1 and then 1, 2, ..., n to out, using recursion (no loop).
// Base case: n === 0. Recursive case: add n, do the trip for n - 1, add n again.
function downAndBack(n) {
  // TODO: your code here
  return;
}

const n = Number(data[0]);
downAndBack(n);
process.stdout.write(out.join(" ") + "\n");
