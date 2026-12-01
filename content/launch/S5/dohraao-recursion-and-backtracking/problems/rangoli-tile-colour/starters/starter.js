const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return "D" or "L": the colour of the tile in row r, column c of the level-k pattern.
// r and c can be up to 2^60, past 2^53: read them with BigInt.
function tileColour(k, r, c) {
  // TODO: your code here
  return "?";
}

// read the input, solve, print
