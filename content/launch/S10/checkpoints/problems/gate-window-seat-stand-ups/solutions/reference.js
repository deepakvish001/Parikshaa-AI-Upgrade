const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function standUps(rows, seats) {
  const between = [6, 4, 0, 0, 8, 24];
  const taken = new Int32Array(100001);
  let total = 0;
  for (let i = 0; i < rows.length; i++) {
    const seat = "ABCDEF".indexOf(seats[i]);
    let bits = taken[rows[i]] & between[seat];
    while (bits) {
      bits &= bits - 1;
      total++;
    }
    taken[rows[i]] |= 1 << seat;
  }
  return total;
}

const p = Number(data[0]);
const rows = [];
const seats = [];
for (let i = 0; i < p; i++) {
  rows.push(Number(data[1 + 2 * i]));
  seats.push(data[2 + 2 * i]);
}
console.log(standUps(rows, seats));
