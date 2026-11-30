const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const out = []; // the numbers called out, in order

// Add 1, 2, ..., n to out, in this order, using recursion (no loop).
// Base case: n === 0. Recursive case: count up to n - 1 first, then add n.
function countUp(n) {
  // TODO: your code here
  return;
}

const n = Number(data[0]);
countUp(n);
process.stdout.write(out.join(" ") + "\n");
