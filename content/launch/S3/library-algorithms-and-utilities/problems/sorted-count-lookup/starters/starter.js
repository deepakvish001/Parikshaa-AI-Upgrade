const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. The prices are sorted: 2 binary searches give the block.
function solve(data) {
  // TODO: return 1 count per query
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
