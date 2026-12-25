const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];


// track i joins a[i] and b[i]. Return the order, or an empty array if there is none.
function openingOrder(n, s, t, a, b) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
