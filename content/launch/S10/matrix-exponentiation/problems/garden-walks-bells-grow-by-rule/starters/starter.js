const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// words[k]: word of kind k. gates[k][i][j]: path i+1 -> j+1. queries: [BigInt L, v].
function bellWalks(words, gates, queries) {
  // TODO: your code here
  return queries.map(() => 0);
}

// read the input, solve, print
