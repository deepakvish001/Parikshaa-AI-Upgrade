const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return [the number of the k-th nearest van, the total distance of the k nearest vans].
// Nearer comes first; on equal distance the smaller van number comes first.
function callVans(p, x, k) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
const n = Number(data[0]);
const k = Number(data[1]);
const x = Number(data[2]);
const p = [];
for (let i = 0; i < n; i++) p.push(Number(data[3 + i]));
const [van, total] = callVans(p, x, k);
process.stdout.write(van + " " + total + "\n");
