const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const take = (k) => data.slice(at, (at += k));


function bestCut(n, load, pump, u, v) {
  // TODO: your code here
  return [-1, -1];
}

// read the input, solve, print
