const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Read the input, solve, print. Sort numbers with (x, y) => x - y, never with the default sort.
function solve(data) {
  // TODO: return 2 lines: the number of good rows, then the first good row or "NONE"
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
