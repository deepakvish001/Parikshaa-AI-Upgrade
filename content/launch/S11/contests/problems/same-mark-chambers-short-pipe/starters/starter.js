const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and mark[i] are for chamber i (index 0 unused). Return n answers.
function shortestPipes(n, parent, mark) {
  // TODO: your code here
  return new Array(n).fill(-1);
}

// read the input, solve, print
