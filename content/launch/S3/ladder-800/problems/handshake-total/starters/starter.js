const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then n and m for each league: 1 line with the number of matches per league
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
