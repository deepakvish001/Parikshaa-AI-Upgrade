const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, C, then d and u for each stop: return the waiting counts line, then the peak load
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
