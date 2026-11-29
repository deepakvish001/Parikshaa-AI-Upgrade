const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. The total stays below 2^53 here, so plain numbers are exact.
function solve(data) {
  // TODO: return the lines to print
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
