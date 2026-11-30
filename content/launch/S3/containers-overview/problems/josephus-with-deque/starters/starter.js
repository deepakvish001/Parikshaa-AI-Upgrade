const [n, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Read the input, solve, print. Return the children in the order they leave.
// Array shift() is O(n): keep a head index instead.
function solve(n, k) {
  // TODO: return the order
  return [];
}

process.stdout.write(solve(n, k).join(" ") + "\n");
