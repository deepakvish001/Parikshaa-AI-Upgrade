const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is q k a b, then q pairs l r: 1 line with 2 counts per range (use BigInt)
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
