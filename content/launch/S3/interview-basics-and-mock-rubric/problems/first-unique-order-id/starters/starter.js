const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, then n order ids (strings): 1 line per order, the first id seen exactly once so far, or NONE
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
