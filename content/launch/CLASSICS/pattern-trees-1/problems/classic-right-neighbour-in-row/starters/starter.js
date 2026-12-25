const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[v] and right[v] are the assistants of v (0 for none). Return nxt of size n + 1.
function neighbours(n, left, right) {
  // TODO: your code here
  return new Int32Array(n + 1);
}

// read the input, solve, print
