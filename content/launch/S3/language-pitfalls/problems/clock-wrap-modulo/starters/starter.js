const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return 1 line for every move.
function solve(data) {
  // TODO: data is n, m, then the n moves (a move can be past 2^53: use BigInt)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
