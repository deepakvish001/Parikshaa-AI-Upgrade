const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Keep the playlist as a linked list: real nodes, or an array pool (val[k], nxt[k], -1 = none).
// Tip: a dummy node in front of the first song, and the node just before the current song.

// Put song x right after the current song (on an empty playlist, x becomes the only song).
function addAfter(x) {
  // TODO: your code here
}

// Remove the current song; the next song (or the first, after the last one) becomes current.
function deleteCurrent() {
  // TODO: your code here
}

// The next song becomes current; after the last song comes the first one again.
function moveNext() {
  // TODO: your code here
}

// The first song becomes current.
function goFirst() {
  // TODO: your code here
}

// read the input, solve, print
