const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Values pass 2^53: keep them as strings or BigInt.
function solve(data) {
  // TODO: return the numbers (as strings) in order of digit sum, then value
  return [];
}

process.stdout.write(solve(data).join(" ") + "\n");
