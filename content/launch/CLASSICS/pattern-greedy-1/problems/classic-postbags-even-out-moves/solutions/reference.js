const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// load[i]: letters in bag i. Return the fewest moves, or -1.
function fewestMoves(load) {
  let total = 0;
  for (const x of load) total += x;
  if (total % load.length !== 0) return -1;
  const target = total / load.length;
  let running = 0;
  let best = 0;
  for (const x of load) {
    running += x - target;
    best = Math.max(best, Math.abs(running), x - target);
  }
  return best;
}

const n = data[0];
console.log(fewestMoves(data.slice(1, 1 + n)));
