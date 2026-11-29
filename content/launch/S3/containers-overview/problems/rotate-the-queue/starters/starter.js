const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. k can be 10^18, past 2^53: use BigInt for it.
function solve(data) {
  // TODO: return the lines to print (one line: the names, front to back)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
