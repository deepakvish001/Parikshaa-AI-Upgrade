const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Products of 2 values can pass 2^53: use BigInt.
function solve(data) {
  // TODO: return the smallest sum of w * finish time, modulo 1000000007
  return 0;
}

process.stdout.write(String(solve(data)) + "\n");
