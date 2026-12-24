const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function heaviestLoads(n, roads, questions) {
  // TODO: your code here
  return new Array(questions.length).fill(-1);
}

// read the input, solve, print
