const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, q, the n prices, then the q budgets: 1 line per budget with the largest number of toys
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
