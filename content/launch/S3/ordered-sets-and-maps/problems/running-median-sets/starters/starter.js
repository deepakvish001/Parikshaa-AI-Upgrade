const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. JavaScript has no sorted multiset built in.
function solve(data) {
  // TODO: return the lines to print, 1 for every median (the value or "EMPTY")
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
