const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [tile, frame] of the k-th smallest size.
function kthPair(n, k, ask) {
  // TODO: your code here
  return [0, 0];
}

const n = data[0], k = data[1];
const tileSize = [0, ...data.slice(2, 2 + n)];
const frameSize = [0, ...data.slice(2 + n)];
let asked = 0;
function ask(i, j) {
  if (++asked > 30 * n + 100) {
    console.log("Too many questions");
    process.exit(0);
  }
  return Math.sign(tileSize[i] - frameSize[j]);
}
// call kthPair and print
