const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// col[i] is the colour of bulb i, nxt[i] the bulb after it (0 = none).
// Unlink every bulb whose colour is v and return the first bulb that is left (0 if none is left).
function removeAll(col, nxt, head, v) {
  // TODO: your code here
  return head;
}

// read the input, solve, print
