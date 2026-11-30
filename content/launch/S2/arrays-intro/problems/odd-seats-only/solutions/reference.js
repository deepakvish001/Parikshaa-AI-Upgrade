const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Seats 1, 3, 5, ... are boxes 0, 2, 4, ...: start at box 0 and jump by 2.
// A row of n seats has Math.floor((n + 1) / 2) odd seats.
function oddSeats(a) {
  const n = a.length;
  const res = new Array(Math.floor((n + 1) / 2)).fill(0);
  let j = 0;
  for (let i = 0; i < n; i += 2) {
    res[j] = a[i];
    j++;
  }
  return res;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const res = oddSeats(a);
process.stdout.write(res.join(" ") + "\n");
