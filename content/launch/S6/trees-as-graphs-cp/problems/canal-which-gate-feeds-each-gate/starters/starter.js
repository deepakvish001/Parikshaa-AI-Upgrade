const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const take = (k) => data.slice(at, (at += k));


function feeders(n, u, v) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
