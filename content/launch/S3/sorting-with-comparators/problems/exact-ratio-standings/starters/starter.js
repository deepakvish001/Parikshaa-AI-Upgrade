const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Products of 2 values can pass 2^53: use BigInt.
function solve(data) {
  // TODO: return the names in the order of the standings
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
