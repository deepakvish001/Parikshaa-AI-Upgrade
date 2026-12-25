const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[L] trips take L hours; a[0] is 0. Return the counts for 1..n modulo 998244353.
function timetables(n, t, a) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
