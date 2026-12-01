const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Sums here stay below 2^53, so Number is exact.
function solve(data) {
  // TODO: return "YES\ni j k l" for 2 pairs with no common index and equal sums, or "NO"
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
