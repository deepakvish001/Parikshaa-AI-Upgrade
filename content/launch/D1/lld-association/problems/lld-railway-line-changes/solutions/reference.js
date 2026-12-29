class Ticket {
  validOn(line) {
    throw new Error("write validOn in your class");
  }
}

class Station {
  #name;
  #lines = new Set();
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  lines() {
    return [...this.#lines];
  }
  // join and quit: only for Line
  join(line) {
    this.#lines.add(line);
  }
  quit(line) {
    this.#lines.delete(line);
  }
}

class Line {
  #name;
  #stations = new Set();
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  addStation(station) {
    if (this.#stations.has(station)) return false;
    this.#stations.add(station);
    station.join(this);
    return true;
  }
  removeStation(station) {
    if (!this.#stations.delete(station)) return false;
    station.quit(this);
    return true;
  }
  stations() {
    return [...this.#stations];
  }
}

const byName = (a, b) => (a.name() < b.name() ? -1 : 1);

class Planner {
  route(start, end, ticket) {
    if (start === end) return [];
    let ride = this.#rides(start, ticket).find((r) => r.line.stations().includes(end));
    const trip = [];
    for (; ride; ride = ride.before) trip.unshift(ride.line);
    return trip;
  }
  reach(start, changes, ticket) {
    const near = this.#rides(start, ticket).filter((r) => r.changes <= changes);
    const found = new Set(near.flatMap((r) => r.line.stations()));
    found.delete(start);
    return [...found].sort(byName);
  }
  // Every line that can be used, fewest changes first, then by the names on the way.
  #rides(start, ticket) {
    const rides = [];
    const seen = new Set();
    const board = (stations, before) => {
      const fresh = new Set(stations.flatMap((s) => s.lines()).filter((x) => !seen.has(x) && ticket.validOn(x)));
      for (const line of [...fresh].sort(byName)) {
        seen.add(line);
        rides.push({ line, before, changes: before ? before.changes + 1 : 0 });
      }
    };
    board([start], null);
    for (const ride of rides) board(ride.line.stations(), ride);
    return rides;
  }
}

// ---- The program around your classes. ----
class BanList extends Ticket {
  banned = new Set();
  validOn(line) {
    return !this.banned.has(line.name());
  }
}

class City {
  lines = new Map();
  stations = new Map();
  ticket = new BanList();
  line(name) {
    return this.lines.get(name) || this.lines.set(name, new Line(name)).get(name);
  }
  station(name) {
    return this.stations.get(name) || this.stations.set(name, new Station(name)).get(name);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const planner = new Planner();
const cities = new Map([["main", new City()]]);
let city = cities.get("main");
const list = (all) => out.push(all.map((x) => x.name()).join(" ") || "-");
for (const row of rows.slice(1)) {
  const [what, a, b] = row.trim().split(" ");
  if (what === "map") city = cities.get(a) || cities.set(a, new City()).get(a);
  else if (what === "ban") city.ticket.banned.add(a);
  else if (what === "allow") city.ticket.banned.delete(a);
  else if (what === "add") out.push(city.line(a).addStation(city.station(b)) ? "yes" : "no");
  else if (what === "remove") out.push(city.line(a).removeStation(city.station(b)) ? "yes" : "no");
  else if (what === "stations") list(city.line(a).stations());
  else if (what === "lines") list(city.station(a).lines());
  else if (what === "route") list(planner.route(city.station(a), city.station(b), city.ticket));
  else list(planner.reach(city.station(a), Number(b), city.ticket));
}
console.log(out.join("\n"));
