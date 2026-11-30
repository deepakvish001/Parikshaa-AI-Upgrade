const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line per "?": the top k tags with counts, or EMPTY.
function solve(data) {
  // TODO: data is q, k, then q tokens: a tag or "?"
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
