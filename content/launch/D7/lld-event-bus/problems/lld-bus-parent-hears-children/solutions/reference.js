class Event {
  constructor(type, text) {
    this.type = type;
    this.text = text;
  }
}

class Handler {
  handle(event) {
    throw new Error("write handle in your class");
  }
}

class EventBus {
  #parents = new Map();
  #subs = new Map();
  #lastId = 0;
  addType(name, parent) {
    if (this.#parents.has(name) || (parent !== "-" && !this.#parents.has(parent))) return false;
    this.#parents.set(name, parent);
    this.#subs.set(name, new Map());
    return true;
  }
  subscribe(type, handler) {
    if (!this.#parents.has(type)) return 0;
    this.#lastId += 1;
    this.#subs.get(type).set(this.#lastId, handler);
    return this.#lastId;
  }
  unsubscribe(id) {
    return [...this.#subs.values()].some((ofType) => ofType.delete(id));
  }
  publish(event) {
    if (!this.#parents.has(event.type)) return -1;
    const hearers = this.#hearers(event.type);
    for (const handler of hearers) handler.handle(event);
    return hearers.length;
  }
  #hearers(type) {
    const found = new Set();
    for (let t = type; t !== "-"; t = this.#parents.get(t)) {
      for (const handler of this.#subs.get(t).values()) found.add(handler);
    }
    return [...found];
  }
}

// ---- The program around your classes. ----
const out = [];

class Logger extends Handler {
  constructor(name) {
    super();
    this.name = name;
  }
  handle(event) {
    out.push(`${this.name} ${event.type} ${event.text}`);
  }
}

class Once extends Logger {
  constructor(name, bus) {
    super(name);
    this.bus = bus;
    this.id = 0;
  }
  handle(event) {
    super.handle(event);
    this.bus.unsubscribe(this.id);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const buses = [new EventBus(), new EventBus()];
let bus = buses[0];
const loggers = new Map();
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "bus") bus = buses[Number(a) - 1];
  else if (name === "type") out.push(bus.addType(a, b) ? "ok" : "no");
  else if (name === "on") {
    if (!loggers.has(b)) loggers.set(b, new Logger(b));
    out.push(bus.subscribe(a, loggers.get(b)));
  } else if (name === "once") {
    const once = new Once(b, bus);
    once.id = bus.subscribe(a, once);
    out.push(once.id);
  } else if (name === "off") out.push(bus.unsubscribe(Number(a)) ? "ok" : "no");
  else out.push(bus.publish(new Event(a, b)));
}
console.log(out.join("\n"));
