const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Suggested state: a queue of tickets (player, stamp) as two parallel rings who and tag of q + 1 slots,
// and stampOf[x] = the stamp of x's current ticket (0 if x is not in the line).
const stampOf = new Int32Array(100001);
let clockNow = 0;

// Player x joins at the back of the turn order.
function joinPlayer(x) {
  // TODO: your code here
}

// Player x leaves the line (x is in the line). Must not search the line.
function leavePlayer(x) {
  // TODO: your code here
}

// The front player plays one turn and goes to the back. Return them, or -1 if the line is empty.
function takeTurn() {
  // TODO: your code here
  return -1;
}

// Return the player whose turn is next, or -1 if the line is empty.
function nextPlayer() {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
