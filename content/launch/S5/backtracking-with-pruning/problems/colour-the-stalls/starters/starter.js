const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// cur holds the colours of stalls 0 .. pos - 1, already checked.
// Try every allowed colour on stall pos, in the given order, and skip a colour that clashes.
// When every stall is painted, push cur.join("") onto lines.
// Return how many colourings this call lists.
function paintFrom(pos, colours, pattern, cur, lines) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
