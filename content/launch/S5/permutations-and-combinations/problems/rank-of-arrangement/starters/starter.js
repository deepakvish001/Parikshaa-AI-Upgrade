const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// word has different letters. Return its position (counting from 1) in the
// dictionary-order list of all arrangements of its letters. The rank can be more
// than 2^53: use BigInt.
function rankOf(word, from) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
