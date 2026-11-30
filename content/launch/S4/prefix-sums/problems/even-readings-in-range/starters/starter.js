const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Read the input, solve, print. Hours are 1-based; readings can be negative.
function solve(data) {
  // TODO: data is n, q, the n readings, then q pairs l r. Return one count per query.
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
