class Movable {
  moveOn() {
    throw new Error("write moveOn in your class");
  }

  place() {
    throw new Error("write place in your class");
  }
}

class Parcel extends Movable {
  constructor(route) {
    super();
    this.route = route;
    this.position = 0;
    this.label = false;
    this.closed = false;
  }

  stickLabel() {
    this.label = true;
  }

  close() {
    this.closed = this.label;
    return this.closed;
  }

  open() {
    this.closed = false;
  }

  moveOn() {
    return false; // TODO
  }

  place() {
    return this.route[this.position];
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
    if (item instanceof Parcel && item.label && item.closed) {
      if (item.position + 1 < item.route.length) {
        item.position++;
        this.#moved++;
        return true;
      }
    }

    return false;
  }

  sendAll() {
    const names = [];
    for (const [name, item] of this.#items) {
      if (item instanceof Parcel && item.label && item.closed) {
        if (item.position + 1 < item.route.length) {
          item.position++;
          this.#moved++;
          names.push(name);
        }
      }
    }

    return names;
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
