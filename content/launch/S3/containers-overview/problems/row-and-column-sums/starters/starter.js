const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. The first 2 numbers are r (rows) and c (columns).
function solve(data) {
  // TODO: return the 2 lines to print: the row sums, then the column sums
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
