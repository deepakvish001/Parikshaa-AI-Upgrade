const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Report k floods the track [ls[k], rs[k]); reports come in this order.
// Return one [count, total] pair per report: after that report, the number of separate
// flooded stretches and the total flooded length.
function floodReports(ls, rs) {
  // TODO: your code here
  return ls.map(() => [0, 0]);
}

// read the input, solve, print
