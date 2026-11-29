const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Walk the chain with a loop, not recursion.
function solve(data) {
  // TODO: return the values in the order the hunt visits them
  return [];
}

process.stdout.write(solve(data).join(" ") + "\n");
