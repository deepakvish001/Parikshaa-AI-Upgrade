const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. The totals here stay far below 2^53, so Number is exact.
function solve(data) {
  // TODO: return how many stretches of consecutive days add up to exactly k
  return -1;
}

process.stdout.write(String(solve(data)) + "\n");
