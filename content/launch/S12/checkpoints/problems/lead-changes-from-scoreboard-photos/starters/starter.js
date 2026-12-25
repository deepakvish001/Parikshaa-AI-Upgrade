const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// most lead changes from margin d, when the last leader is last (1 or -1), with up and down ballots left
function swings(d, last, up, down) {
  // TODO: most changes inside one gap
  return 0;
}

// a[i], b[i] are the votes in photo i. Return the most lead changes, or -1.
function maxLeadChanges(a, b) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
