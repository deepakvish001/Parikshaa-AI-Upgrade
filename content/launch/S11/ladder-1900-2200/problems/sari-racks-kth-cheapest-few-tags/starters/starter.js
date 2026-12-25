const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const racks = [];
let usedCalls = 0;

function ask(i, j) {
  if (++usedCalls > 2500) {
    console.log("Too many questions");
    process.exit(0);
  }
  if (!(i >= 1 && i <= racks.length && j >= 1 && j <= racks[i - 1].length)) {
    console.log("No such tag");
    process.exit(0);
  }
  return racks[i - 1][j - 1];
}

// Return the k-th cheapest price. ask(i, j) reads the j-th price of rack i.
function findPrice(m, k, size) {
  // TODO: your code here
  return 0;
}

const m = data[0];
const k = data[1];
let at = 2;
for (let i = 0; i < m; i++) {
  const size = data[at];
  racks.push(data.slice(at + 1, at + 1 + size));
  at += 1 + size;
}
// solve and print
