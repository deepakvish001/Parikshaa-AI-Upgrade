const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Group k: c[k] passengers ride from stop a[k] to stop b[k]. Stops are 0..L.
// Return [largest load on one stretch, first stretch s (stop s to s + 1) with it,
// number of stretches with it].
function peakLoad(c, a, b, L) {
  // TODO: your code here
  return [0, 0, 0];
}

// read the input, solve, print
