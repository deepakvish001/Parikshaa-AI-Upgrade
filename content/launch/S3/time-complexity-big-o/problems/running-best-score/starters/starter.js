const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Scores can be negative: what should the best start at?
function solve(data) {
  // TODO: return the n values to print
  return [];
}

process.stdout.write(solve(data).join(" ") + "\n");
