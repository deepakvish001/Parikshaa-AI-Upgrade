const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is n, p, then the n cards: 1 line per player with the count and the cards
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
