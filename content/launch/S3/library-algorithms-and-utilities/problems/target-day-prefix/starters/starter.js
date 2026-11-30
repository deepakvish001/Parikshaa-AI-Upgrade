const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every target: a day number or NEVER.
function solve(data) {
  // TODO: data is n, q, then n daily amounts, then q targets
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
