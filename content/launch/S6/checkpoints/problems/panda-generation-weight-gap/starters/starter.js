const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// weight[i] and parent[i] belong to panda i (index 0 unused). Return [generation, gap].
function widestGeneration(n, weight, parent) {
  // TODO: your code here
  return [1, 0];
}

// read the input, solve, print
