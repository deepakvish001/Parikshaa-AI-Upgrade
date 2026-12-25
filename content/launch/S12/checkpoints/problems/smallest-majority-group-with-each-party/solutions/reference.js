const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return, for each party, the size of the smallest ruling group that has it.
function smallestGroups(seats) {
  const order = Int32Array.from(seats).sort().reverse();
  const total = seats.reduce((a, b) => a + b, 0);
  let taken = 0;
  let k = 0;
  while (2 * taken <= total) {
    taken += order[k];
    k++;
  }
  const kth = order[k - 1];
  const rest = taken - kth;
  return seats.map((s) => (s >= kth || 2 * (rest + s) > total ? k : k + 1));
}

const n = data[0];
console.log(smallestGroups(data.slice(1, n + 1)).join(" "));
