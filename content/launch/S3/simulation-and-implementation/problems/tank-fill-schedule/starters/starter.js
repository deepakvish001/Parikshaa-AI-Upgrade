const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, C, L0, then n events (time, IN or OUT, litres): the level
  // after each event in time order, then the total spilled
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
