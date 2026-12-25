const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] is where the trail from clearing i leads (1-based). Return one answer per [a, b].
function firstMeet(n, to, queries) {
  // TODO: your code here
  return queries.map(() => -1);
}

// read the input, solve, print
