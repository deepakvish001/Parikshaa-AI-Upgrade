const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each garland n and the garland: 1 line with the fewest removals per garland
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
