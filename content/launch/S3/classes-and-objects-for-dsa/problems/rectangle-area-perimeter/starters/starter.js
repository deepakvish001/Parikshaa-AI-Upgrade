const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Numbers above 2^53 need BigInt in JavaScript.
function solve(data) {
  // TODO: return the lines to print, one "area perimeter" per rectangle
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
