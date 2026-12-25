const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const read = () => data[pos++];

// Write the class SeatError (it extends Error): new SeatError(coach, short).
class SeatError extends Error {}
// Write reserve(chart, coach, n) and request(chart, coach, n).
function reserve(chart, coach, n) {
  return "";
}
function request(chart, coach, n) {
  return "";
}

const c = read();
const q = read();
const seats = [];
for (let i = 0; i < c; i++) seats.push(read());
const chart = {
  free(coach) {
    if (coach > c) throw new RangeError(`no coach ${coach}`);
    return seats[coach - 1];
  },
  take(coach, n) {
    seats[coach - 1] -= n;
  },
};
const out = [];
for (let i = 0; i < q; i++) {
  const kind = read();
  const coach = read();
  const n = read();
  try {
    out.push(kind === 1 ? reserve(chart, coach, n) : request(chart, coach, n));
  } catch (e) {
    if (e instanceof SeatError) out.push(`${e} | coach ${e.coach} short ${e.short} | ${e instanceof Error}`);
    else out.push(`other ${e.name}: ${e.message}`);
  }
}
console.log(out.join("\n"));
