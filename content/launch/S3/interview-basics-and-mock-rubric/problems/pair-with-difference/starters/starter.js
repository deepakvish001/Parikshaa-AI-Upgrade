const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, k, then n balances: the number of pairs i < j with |a_i - a_j| = k, on 1 line
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
