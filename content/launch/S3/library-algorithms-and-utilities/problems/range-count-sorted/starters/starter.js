const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every query: how many amounts lie in [l, r].
function solve(data) {
  // TODO: data is n, q, then the n amounts, then 2 numbers l and r per query
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
