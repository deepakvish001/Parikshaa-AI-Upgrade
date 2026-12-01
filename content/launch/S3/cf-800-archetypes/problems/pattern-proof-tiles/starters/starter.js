const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is t, then t widths n: 1 line per width with the number of tilings
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
