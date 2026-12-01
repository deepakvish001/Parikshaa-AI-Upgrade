const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return the account numbers in order.
function solve(data) {
  // TODO: return the account numbers from the lowest balance to the highest
  return [];
}

process.stdout.write(solve(data).join(" ") + "\n");
