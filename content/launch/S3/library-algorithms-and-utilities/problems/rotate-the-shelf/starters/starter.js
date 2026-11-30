const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return the final shelf as 1 line.
function solve(data) {
  // TODO: data is n, q, the n book ids, then q operations: "rotl" k, "rotr" k or "rev" l r
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
