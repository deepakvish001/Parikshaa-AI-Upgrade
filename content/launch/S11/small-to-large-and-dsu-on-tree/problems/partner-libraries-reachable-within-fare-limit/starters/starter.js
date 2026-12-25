const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// subject and language are 1-indexed; links is an array of [u, v, w].
function partnerPairs(n, m, q, subject, language, links, limit) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
