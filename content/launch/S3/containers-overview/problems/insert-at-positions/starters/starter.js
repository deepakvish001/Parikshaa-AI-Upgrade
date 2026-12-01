const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return the roll numbers of the final line, from left to right.
// splice(i, 0, x) inserts x at index i; spots count from 1.
function solve(data) {
  // TODO: return the final line
  return [];
}

process.stdout.write(solve(data).join(" ") + "\n");
