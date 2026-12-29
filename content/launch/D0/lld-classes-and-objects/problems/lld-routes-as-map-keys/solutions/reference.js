class Route {
  #stops;
  constructor(stops) {
    this.#stops = [...stops];
  }
  stops() {
    return [...this.#stops];
  }
  withStop(stop) {
    return new Route([...this.#stops, stop]);
  }
  reversed() {
    return new Route(this.stops().reverse());
  }
  equals(other) {
    return other instanceof Route && this.key() === other.key();
  }
  key() {
    return this.#stops.join(" ");
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const routes = new Map();
const fares = new Map();
const buffer = [];
for (const row of rows.slice(1)) {
  const [command, id, a, ...rest] = row.trim().split(" ");
  if (command === "make") {
    buffer.length = 0;
    buffer.push(...rest);
    routes.set(id, new Route(buffer));
  } else if (command === "extend") routes.set(id, routes.get(a).withStop(rest[0]));
  else if (command === "back") routes.set(id, routes.get(a).reversed());
  else if (command === "stops") {
    const stops = routes.get(id).stops();
    out.push(stops.join(" "));
    stops.length = 0;
  } else if (command === "same") out.push(routes.get(id).equals(routes.get(a)) ? "yes" : "no");
  else if (command === "fare") fares.set(routes.get(id).key(), Number(a));
  else if (command === "ask") {
    const key = routes.get(id).key();
    out.push(fares.has(key) ? fares.get(key) : "none");
  } else out.push(fares.size);
}
console.log(out.join("\n"));
