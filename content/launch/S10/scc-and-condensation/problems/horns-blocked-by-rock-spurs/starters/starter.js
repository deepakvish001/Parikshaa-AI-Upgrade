const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// blocked holds pairs [u, v]: village v cannot hear u. Return [parties, heralds, biggest].
function hornGroups(n, blocked) {
  // TODO: your code here
  return [0, 0, 0];
}

// read the input, solve, print
