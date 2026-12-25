const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);


// parent[v] for v = 2..n, type[v] for v = 1..n. Return the counts of the atoms 1..n.
function lineVarieties(n, parent, type) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
