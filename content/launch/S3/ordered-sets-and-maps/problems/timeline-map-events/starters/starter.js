const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return the peak line, then 1 line for every question.
function solve(data) {
  // TODO: data is n, q, then n pairs (minute, change), then q minutes
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
