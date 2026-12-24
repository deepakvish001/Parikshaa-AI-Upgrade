const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const take = (k) => data.slice(at, (at += k));


function dryGates(n, u, v, shut) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
