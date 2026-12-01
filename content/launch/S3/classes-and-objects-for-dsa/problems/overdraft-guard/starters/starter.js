const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A class with a private #balance field can guard the rule.
function solve(data) {
  // TODO: return the 2 lines to print: the final balances, then the number of rejected withdrawals
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
