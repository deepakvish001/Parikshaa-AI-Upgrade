const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// beat[i][j] === "1" means sari i+1 beat sari j+1. Return the ring (1-based) or [].
function winningRing(n, beat) {
  // TODO: your code here
  return [];
}

const n = Number(data[0]);
const beat = data.slice(1);
// solve and print
