const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return the lines oldest first.
function solve(data) {
  // TODO: return the lines "DD-MM-YYYY code" in order
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
