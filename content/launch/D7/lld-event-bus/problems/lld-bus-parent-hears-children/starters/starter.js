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
  // TODO
  addType(name, parent) {
    return false;
  }

  subscribe(type, handler) {
    return 0;
  }

  unsubscribe(id) {
    return false;
  }

  publish(event) {
    return 0;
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
