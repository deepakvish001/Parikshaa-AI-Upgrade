const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every question.
function solve(data) {
  // TODO: data is n, q, then n prices, then the questions ("1 p" or "2 l r")
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
