const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Read the input, solve, print. A plain array's default sort compares numbers as text.
function solve(data) {
  // TODO: return 1 line per budget: the number of pairs with a + b <= t
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
