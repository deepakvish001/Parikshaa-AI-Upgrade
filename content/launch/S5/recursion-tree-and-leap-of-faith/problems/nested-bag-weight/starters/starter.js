const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Read the bag that starts at s[pos] (an opening bracket) at the given depth.
// Return [the total pay of this bag and everything inside it, the index just after its closing bracket].
function parseBag(s, pos, depth) {
  // TODO: your code here
  return [0, pos];
}

// read the input, solve, print
