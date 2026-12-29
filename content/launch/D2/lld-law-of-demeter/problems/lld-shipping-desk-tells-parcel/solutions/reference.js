class Movable {
  moveOn() {
    throw new Error("write moveOn in your class");
  }
  place() {
    throw new Error("write place in your class");
  }
}

class Parcel extends Movable {
  #route;
  #position = 0;
  #label = false;
  #closed = false;
  constructor(route) {
    super();
    this.#route = [...route];
  }
  stickLabel() {
    this.#label = true;
  }
  close() {
    this.#closed = this.#label;
    return this.#closed;
  }
  open() {
    this.#closed = false;
  }
  moveOn() {
    if (!this.#closed || this.#position + 1 === this.#route.length) return false;
    this.#position++;
    if (this.place() === "customs") this.open();
    return true;
  }
  place() {
    return this.#route[this.#position];
  }
}

class Desk {
  #items = new Map();
  #moved = 0;
  take(name, item) {
    if (this.#items.has(name)) return false;
    this.#items.set(name, item);
    return true;
  }
  send(name) {
    const item = this.#items.get(name);
    if (!item || !item.moveOn()) return false;
    this.#moved++;
    return true;
  }
  sendAll() {
    return [...this.#items.keys()].filter((name) => this.send(name));
  }
  moved() {
    return this.#moved;
  }
  where(name) {
    return this.#items.has(name) ? this.#items.get(name).place() : "unknown";
  }
}

// ---- The program around your classes. ----
class Envelope extends Movable {
  constructor(route) {
    super();
    this.route = route;
    this.told = 0;
  }
  moveOn() {
    this.told++;
    return this.told % 2 === 0 && this.told / 2 < this.route.length;
  }
  place() {
    return this.route[Math.min(Math.floor(this.told / 2), this.route.length - 1)];
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const word = (answer) => out.push(answer ? "yes" : "no");
const desk = new Desk();
const parcels = new Map();
const routes = new Map();
for (const row of rows.slice(1)) {
  const [name, id, ...route] = row.trim().split(" ");
  if (name === "parcel") {
    const parcel = new Parcel(route);
    const taken = desk.take(id, parcel);
    if (taken) {
      parcels.set(id, parcel);
      routes.set(id, route);
    }
    word(taken);
  } else if (name === "envelope") word(desk.take(id, new Envelope(route)));
  else if (name === "extend") routes.get(id).push(route[0]);
  else if (name === "stick") parcels.get(id).stickLabel();
  else if (name === "open") parcels.get(id).open();
  else if (name === "close") word(parcels.get(id).close());
  else if (name === "send") word(desk.send(id));
  else if (name === "all") out.push(desk.sendAll().join(" ") || "-");
  else out.push(name === "moved" ? desk.moved() : desk.where(id));
}
console.log(out.join("\n"));
