class WakeCalls {
  constructor() {
    this.calls = []; // { at, number, seat }, the earliest first, dead entries too
    this.live = new Map(); // seat -> the number of its present booking
    this.number = 0;
  }

  /** JavaScript has no heap; for 2000 bookings a list kept in order does. A tie goes behind its equals. */
  book(now, seat, at) {
    this.number += 1;
    this.live.set(seat, this.number);
    const place = this.calls.findIndex((call) => call.at > at);
    this.calls.splice(place < 0 ? this.calls.length : place, 0, { at, number: this.number, seat });
  }

  cancel(now, seat) {
    return this.live.delete(seat);
  }

  /** The earliest live booking, or undefined; dead entries in front are thrown away. */
  earliest() {
    while (this.calls.length > 0 && this.live.get(this.calls[0].seat) !== this.calls[0].number) this.calls.shift();
    return this.calls[0];
  }

  due(now, limit) {
    const out = [];
    while (out.length < limit && this.earliest()?.at <= now) {
      const { seat } = this.calls.shift();
      this.live.delete(seat);
      out.push(seat);
    }
    return out;
  }

  wait(now) {
    const call = this.earliest();
    return call ? Math.max(0, call.at - now) : null;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const calls = new WakeCalls();
  const out = [];
  for (const line of lines.slice(1)) {
    const [kind, time, x, at] = line.split(" ");
    const now = Number(time);
    if (kind === "book") calls.book(now, x, Number(at));
    else if (kind === "cancel") out.push(calls.cancel(now, x) ? "cancelled" : "no booking");
    else if (kind === "due") out.push(`call ${calls.due(now, Number(x)).join(" ") || "-"}`);
    else out.push(`sleep ${calls.wait(now) ?? "-"}`);
  }
  console.log(out.join("\n"));
}

main();
