const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Keep the running order as a doubly linked list: real nodes, or arrays prv[k] and nxt[k]
// for act k, with sentinels (for example node 0 before the first act and node n + 1 after the last).

// Move the acts a..b (a block in the current order) to right after act c (c = 0: the front).
function moveBlock(a, b, c) {
  // TODO: your code here
}

// read the input, solve, print
