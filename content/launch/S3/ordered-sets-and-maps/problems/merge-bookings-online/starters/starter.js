const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Every value here stays far below 2^53, so Number is exact.
function solve(data) {
  // TODO: return an array of n strings "blocks total", 1 per booking
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
