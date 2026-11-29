const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Read the input, solve, print. A product can reach 10^18, past 2^53: plain Numbers lose digits there.
function solve(data) {
  // TODO: return the lines to print
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
