const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [tile, frame] of the k-th smallest size.
function kthPair(n, k, ask) {
  let tiles = Array.from({ length: n }, (_, i) => i + 1);
  let frames = tiles.slice();
  for (;;) {
    const frame = frames[Math.floor(Math.random() * frames.length)];
    const smaller = [], bigger = [], low = [], high = [];
    let partner = 0;
    for (const tile of tiles) {
      const way = ask(tile, frame);
      if (way < 0) smaller.push(tile);
      else if (way > 0) bigger.push(tile);
      else partner = tile;
    }
    for (const other of frames) {
      if (other === frame) continue;
      if (ask(partner, other) > 0) low.push(other);
      else high.push(other);
    }
    const rank = smaller.length + 1;
    if (k === rank) return [partner, frame];
    if (k < rank) {
      tiles = smaller;
      frames = low;
    } else {
      tiles = bigger;
      frames = high;
      k -= rank;
    }
  }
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
console.log(kthPair(n, k, ask).join(" "));
