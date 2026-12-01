const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, m, q, the n rows, then the commands: return the rows of the turned board
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
