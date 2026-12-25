const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const SIZE = 1 << 17;


// a has n tags; order k asks about positions l[k]..r[k] (from 1).
function clearTags(n, q, d, a, l, r) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
