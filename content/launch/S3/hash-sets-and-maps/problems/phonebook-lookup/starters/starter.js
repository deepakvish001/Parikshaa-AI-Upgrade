const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A Map from name to number; get() of a missing name is undefined.
function solve(data) {
  // TODO: return the lines to print
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
