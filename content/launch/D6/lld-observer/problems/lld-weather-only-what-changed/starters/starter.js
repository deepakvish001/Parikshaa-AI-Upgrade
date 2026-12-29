class Change {
  constructor(part, value) {
    this.part = part;
    this.value = value;
  }
}

class Display {
  update(changes) {
    throw new Error("write update in your class");
  }
}

// readings is a Map from part to value.
class Screen extends Display {
  update(changes) {} // TODO
  lines() {
    return [];
  }
}

class Station {
  subscribe(display, parts) {}
  unsubscribe(display, parts) {}
  measure(readings) {
    return 0;
  }
}

// ---- The program around your classes. ----
class Tape extends Display {
  constructor(name, log) {
    super();
    this.name = name;
    this.log = log;
  }

  update(changes) {
    this.log.push(`${this.name}[${changes.map((c) => `${c.part}=${c.value}`).join(",")}]`);
    changes.length = 0;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const station = new Station();
const displays = new Map();
const log = [];
const parts = [];
const readings = new Map();
for (const row of rows.slice(1)) {
  const [command, name, ...rest] = row.trim().split(" ");
  if (command === "screen") displays.set(name, new Screen());
  else if (command === "tape") displays.set(name, new Tape(name, log));
  else if (command === "show") out.push(displays.get(name).lines().join(" ") || "-");
  else if (command === "measure") {
    for (let i = 0; i < rest.length; i += 2) readings.set(rest[i], Number(rest[i + 1]));
    log.length = 0;
    const told = station.measure(readings);
    out.push([told, ...log].join(" "));
    readings.clear();
  } else {
    parts.push(...rest.slice(1));
    if (command === "subscribe") station.subscribe(displays.get(name), parts);
    else station.unsubscribe(displays.get(name), parts);
    parts.length = 0;
  }
}

console.log(out.join("\n"));
