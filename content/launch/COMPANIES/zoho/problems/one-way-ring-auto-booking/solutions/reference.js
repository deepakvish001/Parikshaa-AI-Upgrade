const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class AutoStand {
  constructor(s, w, stops) {
    this.s = s;
    this.w = w;
    this.stop = stops.slice();
    this.free = stops.map(() => 0);
    this.money = stops.map(() => 0);
    this.rides = stops.map(() => 0);
    this.count = 0;
  }

  book(t, start, end) {
    const s = this.s;
    if (start < 1 || start > s || end < 1 || end > s) return "BAD STOP";
    if (start === end) return "SAME STOP";
    let best = -1;
    let bestPickup = 0;
    for (let i = 0; i < this.stop.length; i++) {
      const pickup = Math.max(t, this.free[i]) + ((start - this.stop[i] + s) % s);
      if (pickup - t <= this.w && (best < 0 || pickup < bestPickup || (pickup === bestPickup && this.free[i] < this.free[best]))) {
        best = i;
        bestPickup = pickup;
      }
    }
    if (best < 0) return "NO AUTO";
    const ride = (end - start + s) % s;
    const fare = ride * (start > end ? 15 : 10);
    this.count++;
    this.rides[best]++;
    this.money[best] += fare;
    this.free[best] = bestPickup + ride;
    this.stop[best] = end;
    return `BOOKED ${this.count} ${best + 1} ${fare} ${bestPickup}`;
  }

  where(t, a) {
    if (a < 1 || a > this.stop.length) return "NO SUCH AUTO";
    if (this.free[a - 1] > t) return `BUSY ${this.stop[a - 1]} ${this.free[a - 1]}`;
    return `FREE ${this.stop[a - 1]}`;
  }

  earn(a) {
    if (a < 1 || a > this.stop.length) return "NO SUCH AUTO";
    return `${this.rides[a - 1]} ${this.money[a - 1]}`;
  }
}

let at = 0;
const next = () => data[at++];
const num = () => Number(next());
const [s, k, w, q] = [num(), num(), num(), num()];
const stops = [];
for (let i = 0; i < k; i++) stops.push(num());
const app = new AutoStand(s, w, stops);
const out = [];
for (let i = 0; i < q; i++) {
  const command = next();
  if (command === "BOOK") {
    const t = num(), start = num(), end = num();
    out.push(app.book(t, start, end));
  } else if (command === "WHERE") {
    const t = num(), a = num();
    out.push(app.where(t, a));
  } else {
    out.push(app.earn(num()));
  }
}
console.log(out.join("\n"));
