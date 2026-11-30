const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. JavaScript has no priority queue: write a small binary min-heap.
function solve(data) {
  // TODO: return one line per pop: the smallest value or EMPTY
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
