const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// a is sorted. Add to out (as text lines) every distinct way to finish cur with items
// from a[start..] whose prices add up to exactly left, in dictionary order.
function buildBundles(a, start, left, cur, out) {
  // TODO: your code here
}

// read the input, solve, print
