const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// your own helper, if you need one

// Question j has n[j] cots, m[j] colours and k[j] matching pairs. Return the list of answers.
function countColourings(q, n, m, k) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
