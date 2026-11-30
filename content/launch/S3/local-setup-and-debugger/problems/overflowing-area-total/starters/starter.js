const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Areas pass 2^53: a Number is not exact there, use BigInt.
function solve(data) {
  // TODO: return 1 line per query
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
