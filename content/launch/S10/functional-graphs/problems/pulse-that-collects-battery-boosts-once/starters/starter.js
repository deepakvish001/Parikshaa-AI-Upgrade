const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to, w, b are for transformers 1..n. Return [lines, stop] for every test (ss[t], es[t]).
// e is at most 10^15, so ordinary numbers are exact.
function runPulses(n, to, w, b, ss, es) {
  // TODO: your code here
  return ss.map((s) => [0, s]);
}

// read the input, solve, print
