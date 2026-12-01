const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. A class with a static field can hold the shared total.
function solve(data) {
  // TODO: return the lines to print, one for each get and total
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
