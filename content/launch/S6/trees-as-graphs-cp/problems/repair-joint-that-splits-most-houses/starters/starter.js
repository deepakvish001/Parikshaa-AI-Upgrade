const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const take = (k) => data.slice(at, (at += k));


function worstJoint(n, home, u, v) {
  // TODO: your code here
  return [1, 0];
}

// read the input, solve, print
