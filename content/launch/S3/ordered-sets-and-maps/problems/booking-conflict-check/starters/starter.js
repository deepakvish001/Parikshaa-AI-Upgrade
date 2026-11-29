const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return ACCEPT or REJECT for every request, in order.
function solve(data) {
  // TODO: data is n, then n pairs l r
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
