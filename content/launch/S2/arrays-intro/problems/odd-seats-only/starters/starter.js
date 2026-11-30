const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return a new array with the roll numbers at seats 1, 3, 5, ... (seat 1 is box 0).
function oddSeats(a) {
  const n = a.length;
  const res = new Array(Math.floor((n + 1) / 2)).fill(0);
  // TODO: your code here
  return res;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const res = oddSeats(a);
process.stdout.write(res.join(" ") + "\n");
