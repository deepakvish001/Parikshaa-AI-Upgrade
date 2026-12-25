const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// paths is a list of [u, v, w], one way from u to v. Return [entrance, cost].
function bestGate(n, paths) {
  // TODO: your code here
  return [1, 0];
}

// read the input, solve, print
