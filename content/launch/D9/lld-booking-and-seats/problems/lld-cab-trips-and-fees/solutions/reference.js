class MatchRule {
  score(distance, trips) {
    throw new Error("write score in your class");
  }
}

class Cab {
  constructor(name, x, y) {
    this.name = name;
    this.trips = 0;
    this.free = true;
    this.standAt(x, y);
  }
  standAt(x, y) {
    this.x = x;
    this.y = y;
  }
}

class Trip {
  #since = 0;
  constructor(rider, x, y) {
    Object.assign(this, { rider, x, y });
    this.state = "coming";
    this.cab = null;
    this.gaveUp = new Set();
  }
  distance(x, y) {
    return Math.abs(this.x - x) + Math.abs(this.y - y);
  }
  isOver() {
    return this.state === "finished" || this.state === "cancelled";
  }
  take(cab, now) {
    this.cab = cab;
    this.#since = now;
    this.state = "coming";
    cab.free = false;
  }
  end(state) {
    this.state = state;
    this.cab.free = true;
  }
  cancelFee(now) {
    if (this.state === "waiting") return 50;
    return now - this.#since > 120 ? 30 : 0;
  }
}

class CabService {
  #rule;
  #cabs = new Map();
  #trips = [];
  #owed = new Map();
  constructor(rule) {
    this.#rule = rule;
  }
  addCab(cab, x, y) {
    if (this.#cabs.has(cab)) return false;
    this.#cabs.set(cab, new Cab(cab, x, y));
    return true;
  }
  request(rider, x, y, now) {
    if (this.#trips.some((t) => t.rider === rider && !t.isOver())) return 0;
    const trip = new Trip(rider, x, y);
    return this.#findCab(trip, now) ? this.#trips.push(trip) : 0;
  }
  arrive(number) {
    const trip = this.#in(number, "coming");
    if (!trip) return false;
    trip.state = "waiting";
    trip.cab.standAt(trip.x, trip.y);
    return true;
  }
  start(number) {
    const trip = this.#in(number, "waiting");
    if (!trip) return false;
    trip.state = "riding";
    return true;
  }
  finish(number, x, y) {
    const trip = this.#in(number, "riding");
    if (!trip) return -1;
    trip.end("finished");
    trip.cab.standAt(x, y);
    trip.cab.trips++;
    const fees = this.owes(trip.rider);
    this.#owed.delete(trip.rider);
    return 40 + 12 * trip.distance(x, y) + fees;
  }
  cancel(number, now) {
    const trip = this.#in(number, "coming", "waiting");
    if (!trip) return -1;
    const fee = trip.cancelFee(now);
    trip.end("cancelled");
    this.#owed.set(trip.rider, this.owes(trip.rider) + fee);
    return fee;
  }
  giveUp(number, now) {
    const trip = this.#in(number, "coming", "waiting");
    if (!trip) return false;
    trip.end("cancelled");
    trip.gaveUp.add(trip.cab);
    this.#findCab(trip, now);
    return true;
  }
  show(number) {
    const trip = this.#trips[number - 1];
    return trip ? `${trip.state} ${trip.cab.name}` : "unknown";
  }
  owes(rider) {
    return this.#owed.get(rider) ?? 0;
  }
  #in(number, ...states) {
    const trip = this.#trips[number - 1];
    return trip && states.includes(trip.state) ? trip : null;
  }
  #findCab(trip, now) {
    let best = null;
    let low = 0;
    for (const cab of this.#cabs.values()) {
      if (!cab.free || trip.gaveUp.has(cab)) continue;
      const score = this.#rule.score(trip.distance(cab.x, cab.y), cab.trips);
      if (best === null || score < low) [best, low] = [cab, score];
    }
    if (best !== null) trip.take(best, now);
    return best !== null;
  }
}

// ---- The program around your classes. ----
class Near extends MatchRule {
  score(distance, trips) {
    return distance;
  }
}

class Fair extends MatchRule {
  constructor(k) {
    super();
    this.k = k;
  }
  score(distance, trips) {
    return distance + this.k * trips;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const services = [new CabService(new Near())];
let service = services[0];
const word = (ok) => (ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, first, ...rest] = row.trim().split(" ");
  const [a, b, c] = rest.map(Number);
  const n = Number(first);
  if (name === "near" || name === "fair") {
    service = new CabService(name === "near" ? new Near() : new Fair(n));
    services.push(service);
  } else if (name === "use") service = services[n - 1];
  else if (name === "cab") out.push(word(service.addCab(first, a, b)));
  else if (name === "request") out.push(service.request(first, a, b, c));
  else if (name === "arrive") out.push(word(service.arrive(n)));
  else if (name === "start") out.push(word(service.start(n)));
  else if (name === "finish") out.push(service.finish(n, a, b));
  else if (name === "cancel") out.push(service.cancel(n, a));
  else if (name === "giveup") out.push(word(service.giveUp(n, a)));
  else if (name === "show") out.push(service.show(n));
  else out.push(service.owes(first));
}
console.log(out.join("\n"));
