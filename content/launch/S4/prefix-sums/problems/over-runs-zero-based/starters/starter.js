const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Read the input, solve, print. Overs and queries are 0-based: over 0 is the first over.
function solve(data) {
  // TODO: data is n, q, the n runs, then q pairs l r. Return one total per query.
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
