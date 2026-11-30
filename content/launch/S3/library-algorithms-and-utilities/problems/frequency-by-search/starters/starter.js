const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Return 1 line for every query: "total YES" or "total NO".
function solve(data) {
  // TODO: data is n, q, then n amounts, then q pairs x y
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
