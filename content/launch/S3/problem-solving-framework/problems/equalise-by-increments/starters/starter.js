const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, then n star counts: the fewest days and the final count on 1 line
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
