const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Read the input, solve, print. Return [colours, lengths] of the blocks of equal neighbours.
function solve(row) {
  // TODO: return the 2 lists
  return [[], []];
}

const [colours, lengths] = solve(data.slice(1, 1 + data[0]));
process.stdout.write(colours.join(" ") + "\n" + lengths.join(" ") + "\n");
