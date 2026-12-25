const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] describe the cable above dish i (i = 2..n). Return [total, dish].
function bestDrop(n, parent, length, listed) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
