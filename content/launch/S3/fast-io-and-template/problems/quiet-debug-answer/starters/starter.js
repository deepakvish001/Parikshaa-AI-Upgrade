const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. Debug with console.error, never with console.log.
function solve(data) {
  // TODO: data is n, then the n entries; return the n balances, then "best day"
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
