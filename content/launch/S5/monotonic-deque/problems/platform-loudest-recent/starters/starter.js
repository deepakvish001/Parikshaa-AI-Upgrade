const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// g[i]: seconds since the previous announcement, v[i]: its loudness.
// Return, for each announcement i, the loudest one within the last w seconds (i included).
function loudestRecent(g, v, w) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
