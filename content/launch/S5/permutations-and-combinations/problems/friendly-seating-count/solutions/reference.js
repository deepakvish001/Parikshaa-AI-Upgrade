const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Seats 0..placed-1 are filled, friend `last` sits in seat placed-1 (-1: no one yet),
// used[i] tells who is seated. Returns how many ways there are to fill the other seats
// so that every two neighbours differ in height by at most d.
function countSeatings(h, d, used, last, placed) {
  const n = h.length;
  if (placed === n) return 1;
  let total = 0;
  for (let i = 0; i < n; i++) {
    if (used[i]) continue;
    if (last !== -1 && Math.abs(h[i] - h[last]) > d) continue; // not friendly: cut here
    used[i] = true;
    total += countSeatings(h, d, used, i, placed + 1);
    used[i] = false;
  }
  return total;
}

const n = data[0];
const d = data[1];
const h = data.slice(2, 2 + n);
console.log(String(countSeatings(h, d, new Array(n).fill(false), -1, 0)));
