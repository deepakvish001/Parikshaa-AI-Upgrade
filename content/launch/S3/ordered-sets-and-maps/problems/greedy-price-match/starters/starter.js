const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every customer: a card value or -1.
function solve(data) {
  // TODO: data is n, m, then the n card values, then the m budgets
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
