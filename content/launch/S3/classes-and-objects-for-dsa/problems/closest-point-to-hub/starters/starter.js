const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Array.prototype.sort takes a comparator (a, b) => negative, 0 or positive.
function solve(data) {
  // TODO: return the lines to print, one point "x y" per line in the right order
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
