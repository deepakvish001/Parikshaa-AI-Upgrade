const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Every sum stays below 2^53, so Number is exact here.
function solve(data) {
  // TODO: return the lines to print: "L count" for each trip
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
