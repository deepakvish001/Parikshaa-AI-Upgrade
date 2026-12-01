const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Return the smallest total cost to ride from km 0 to km n, with a pump at every km 0 .. n - 1
// (price c[t] per litre), 1 litre per km, a tank of k litres, and an empty tank at the start.
// Suggested: for every km, find the lowest price among the pumps whose petrol can still be in
// the tank, with an Int32Array deque (head and tail) of pumps whose prices rise from front to back.
function cheapestTrip(c, k) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
