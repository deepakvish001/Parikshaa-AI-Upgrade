const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];


// w[1..n] are the people, road i joins a[i] and b[i]. Return the smallest difference or -1.
function fairestSplit(n, w, a, b) {
  // TODO: your code here
  return -2;
}

// read the input, solve, print
