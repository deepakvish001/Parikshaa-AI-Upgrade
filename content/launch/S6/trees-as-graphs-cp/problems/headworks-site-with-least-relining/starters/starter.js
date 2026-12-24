const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const take = (k) => data.slice(at, (at += k));


function bestSite(n, sites, u, v, len) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
