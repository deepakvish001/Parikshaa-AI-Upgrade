const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// "HH:MM" -> minutes after midnight: 09:50 is 9 * 60 + 50 = 590.
function minutesOf(t) {
  return Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
}

// 20 covers the first hour, even a stay of 0 minutes.
function feeFor(stay) {
  if (stay <= 60) return 20;
  const extra = stay - 60;
  const halves = Math.floor((extra + 29) / 30); // every started half hour counts
  return 20 + 10 * halves;
}

function parkingFees(enter, leave) {
  const n = enter.length;
  const fees = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    const stay = minutesOf(leave[i]) - minutesOf(enter[i]);
    fees[i] = feeFor(stay);
  }
  return fees;
}

const n = Number(data[0]);
const enter = data.slice(1, 1 + n);
const leave = data.slice(1 + n, 1 + 2 * n);
const fees = parkingFees(enter, leave);
process.stdout.write(fees.join(" ") + "\n");
