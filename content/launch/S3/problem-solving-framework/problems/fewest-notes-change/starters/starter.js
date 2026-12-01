const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is q, then q amounts: 1 line per amount, the pieces, then the 10 counts
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
