const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print. Piles reach 10^18: use BigInt for them.
function solve(data) {
  // TODO: data is n, then the n piles: return the number of turns, then 1 letter per pile
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
