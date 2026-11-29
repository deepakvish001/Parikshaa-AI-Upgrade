const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Read the input, solve, print. Return all numbers of a and b in 1 sorted array.
function solve(a, b) {
  // TODO: merge with 2 indexes
  return [];
}

const n = data[0];
const m = data[1];
process.stdout.write(solve(data.slice(2, 2 + n), data.slice(2 + n, 2 + n + m)).join(" ") + "\n");
