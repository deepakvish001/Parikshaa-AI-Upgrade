const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// cur holds the guests already seated on chairs 0 .. cur.length - 1; used[g] is true for them.
// Try every free guest on the next chair, in input order. When every chair is full, push one line onto lines.
// Return how many orders this call lists.
function seatAll(names, used, cur, lines) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
