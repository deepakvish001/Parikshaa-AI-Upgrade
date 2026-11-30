const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line: the final row, the final column and the bumps.
function solve(data) {
  // TODO: data is rows, cols, then rows grid lines, then m and the command string
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
