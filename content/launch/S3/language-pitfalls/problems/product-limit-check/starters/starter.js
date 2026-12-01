const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, L, then n pairs a b: YES or NO for each pair, then the count of YES
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
