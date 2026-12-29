class Ticket {
  validOn(line) {
    throw new Error("write validOn in your class");
  }
}

class Station {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  lines() {
    return [];
  }
}

class Line {
  constructor(name) {}
  name() {
    return "";
  }

  addStation(station) {
    return false;
  }

  removeStation(station) {
    return false;
  }

  stations() {
    return [];
  }
}

class Planner {
  route(start, end, ticket) {
    return [];
  }

  reach(start, changes, ticket) {
    return [];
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
