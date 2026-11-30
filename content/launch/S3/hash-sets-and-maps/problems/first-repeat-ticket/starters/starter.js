const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Tickets go past 2^53: keep them as strings (or BigInt) in a Set.
function solve(data) {
  // TODO: return the lines to print
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
