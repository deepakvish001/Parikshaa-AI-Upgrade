const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// fee[i] belongs to actor i + 1; pairs holds [u, v, w]. Return [p, q, actors].
function bestGroup(n, fee, pairs) {
  // TODO: your code here
  return [0, 1, []];
}

// read the input, solve, print
