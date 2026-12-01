const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the fewest pump stops to cover dist km, starting with fuel litres (1 litre = 1 km).
// Pump i is at km xs[i] (sorted) and gives gs[i] litres. Return -1 if the bus cannot get there.
// JavaScript has no priority queue: write a small max-heap.
function fewestStops(dist, fuel, xs, gs) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
