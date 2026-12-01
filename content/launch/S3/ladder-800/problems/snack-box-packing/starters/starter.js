const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then x, y and c for each order: 1 line with the fewest cartons per order
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
