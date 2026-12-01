const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Read the input, solve, print. unshift() is slow on a long array: keep a head and a tail index.
function solve(data) {
  // TODO: return one line per draw (a card or NONE), then the deck from top to bottom or EMPTY
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
