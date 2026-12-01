const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then for each card set n and the n numbers: 1 line YES or NO per set
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
