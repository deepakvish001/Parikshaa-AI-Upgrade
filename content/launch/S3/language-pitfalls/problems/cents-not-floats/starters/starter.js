const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A balance in paise passes 2^53: use BigInt, not Number.
function solve(data) {
  // TODO: return 1 line per question
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
