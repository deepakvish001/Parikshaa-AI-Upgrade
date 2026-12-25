const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const read = () => data[pos++];

class SeatError extends Error {
  constructor(coach, short) {
    super(`coach ${coach} is short by ${short}`);
    // the name stays "Error"
    this.coach = coach;
    this.short = short;
  }
}

function reserve(chart, coach, n) {
  const free = chart.free(coach);
  if (n > free) throw new SeatError(coach, n - free);
  chart.take(coach, n);
  return `booked ${n}`;
}

function request(chart, coach, n) {
  try {
    return reserve(chart, coach, n);
  } catch (e) {
    if (e instanceof SeatError) return `waitlist ${e.short}`;
    throw e;
  }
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
