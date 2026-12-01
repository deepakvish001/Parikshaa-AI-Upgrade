const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each row n and the n weights: 1 line YES or NO per row
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
