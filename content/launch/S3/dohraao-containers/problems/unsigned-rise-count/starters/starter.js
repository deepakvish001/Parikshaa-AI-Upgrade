const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A sheet can have 0 readings.
function solve(data) {
  // TODO: return 1 count per sheet
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
