const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const inside = new Map();
const totals = new Map();

// The card enters this station at time t.
function checkIn(card, station, t) {
  inside.set(card, [station, t]);
}

// The card leaves at this station at time t.
function checkOut(card, station, t) {
  const [start, began] = inside.get(card);
  inside.delete(card);
  const key = start + "-" + station;
  if (!totals.has(key)) totals.set(key, [0, 0]);
  const total = totals.get(key);
  total[0] += t - began;
  total[1]++;
}

// Return the average ride time from start to end.
function average(start, end) {
  const total = totals.get(start + "-" + end);
  return total[0] / total[1];
}

const out = [];
let i = 1;
for (let line = 0; line < Number(data[0]); line++) {
  const op = data[i];
  if (op === "avg") {
    out.push(average(data[i + 1], data[i + 2]).toFixed(6));
    i += 3;
  } else {
    const tap = op === "in" ? checkIn : checkOut;
    tap(Number(data[i + 1]), data[i + 2], Number(data[i + 3]));
    i += 4;
  }
}
console.log(out.join("\n"));
