const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line per score: the k-th largest so far, or -1.
function solve(data) {
  // TODO: data is n, k, then n scores
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
