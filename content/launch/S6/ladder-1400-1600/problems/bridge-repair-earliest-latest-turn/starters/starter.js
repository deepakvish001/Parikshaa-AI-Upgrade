const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules are pairs [u, v]: u before v. Return [earliest, latest] or [-1, -1].
function turnRange(n, rules, x) {
  // TODO: your code here
  return [-1, -1];
}

// read the input, solve, print
