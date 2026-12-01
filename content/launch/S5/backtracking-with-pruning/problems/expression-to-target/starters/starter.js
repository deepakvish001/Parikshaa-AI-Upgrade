const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Decide the gap before digit i. done: the sum of the finished numbers; last: the number
// being written, with its sign. Add every full expression whose value is T to found.
function build(i, done, last, s, T, rest, pow10, expr, found) {
  // TODO: your code here
}

// Return every expression of s with value T, in the order nothing < '+' < '-'.
function findExpressions(s, T) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
