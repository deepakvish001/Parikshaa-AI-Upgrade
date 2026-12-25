const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// from[i] -> to[i] are the transfers. Return the extra trips as [start, end] pairs.
function addTrips(n, from, to) {
  // TODO: your code here
  return [];
}

const n = data[0];
const m = data[1];
const from = [];
const to = [];
for (let i = 0; i < m; i++) {
  from.push(data[2 + 2 * i]);
  to.push(data[3 + 2 * i]);
}
// solve and print
