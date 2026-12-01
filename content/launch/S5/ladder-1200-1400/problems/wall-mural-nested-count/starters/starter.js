const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Mural i covers the wall from metre l[i] to metre r[i].
// Return an array: element i is how many other murals lie fully inside mural i.
function countInside(l, r) {
  // TODO: your code here
  return new Array(l.length).fill(0);
}

// read the input, solve, print
