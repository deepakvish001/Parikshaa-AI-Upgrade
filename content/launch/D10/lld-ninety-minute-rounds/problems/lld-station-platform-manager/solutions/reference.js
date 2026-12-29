class Listener {
  hear(train, text) {
    throw new Error("write hear in your class");
  }
}

class Train {
  platform = null;
  constructor(name, coaches, arrival, departure) {
    this.name = name;
    this.coaches = coaches;
    this.arrival = arrival;
    this.departure = departure;
  }
  shift(minutes) {
    this.arrival += minutes;
    this.departure += minutes;
  }
}

class Station {
  #gap;
  #platforms = new Map();
  #trains = new Map();
  #line = [];
  #listeners = [];
  #texts = [];
  constructor(gap) {
    this.#gap = gap;
  }
  #on(platform) {
    return [...this.#trains.values()].filter((t) => t.platform === platform).sort((a, b) => a.arrival - b.arrival);
  }
  // Try the platform it had, then all of them; else the end of the line.
  #seat(train) {
    const old = train.platform;
    const waited = this.#line.includes(train);
    this.#line = this.#line.filter((t) => t !== train);
    train.platform = null;
    const names = [...this.#platforms.keys()];
    const free = (name) =>
      train.coaches <= this.#platforms.get(name) && this.conflicts(name, train.arrival, train.departure).length === 0;
    train.platform = (old ? [old, ...names] : names).find(free) ?? null;
    if (train.platform === null) {
      this.#line.push(train);
      if (!waited) this.#texts.push([train.name, "waits"]);
    } else if (train.platform !== old) {
      this.#texts.push([train.name, `platform ${train.platform}`]);
    }
  }
  // Every train in the line once; those that stay keep their order.
  #settle() {
    for (const train of [...this.#line]) this.#seat(train);
  }
  #speak() {
    const texts = this.#texts;
    this.#texts = [];
    for (const [train, text] of texts) for (const listener of this.#listeners) listener.hear(train, text);
  }
  addPlatform(name, coaches) {
    if (this.#platforms.has(name)) return false;
    this.#platforms.set(name, coaches);
    this.#settle();
    this.#speak();
    return true;
  }
  addListener(listener) {
    this.#listeners.push(listener);
  }
  plan(name, coaches, arrival, departure) {
    if (this.#trains.has(name)) return "known";
    const train = new Train(name, coaches, arrival, departure);
    this.#trains.set(name, train);
    this.#seat(train);
    this.#speak();
    return this.platformOf(name);
  }
  delay(name, minutes) {
    const train = this.#trains.get(name);
    if (!train) return "unknown";
    this.#texts.push([name, `late ${minutes}`]);
    train.shift(minutes);
    this.#seat(train);
    this.#settle();
    this.#speak();
    return this.platformOf(name);
  }
  cancel(name) {
    const train = this.#trains.get(name);
    if (!train) return false;
    this.#trains.delete(name);
    this.#line = this.#line.filter((t) => t !== train);
    this.#texts.push([name, "cancelled"]);
    this.#settle();
    this.#speak();
    return true;
  }
  platformOf(name) {
    const train = this.#trains.get(name);
    return train ? (train.platform ?? "wait") : "unknown";
  }
  board(platform) {
    return this.#on(platform).map((t) => `${t.name}:${t.arrival}-${t.departure}`);
  }
  conflicts(platform, arrival, departure) {
    return this.#on(platform)
      .filter((t) => arrival < t.departure + this.#gap && t.arrival < departure + this.#gap)
      .map((t) => t.name);
  }
}

// ---- The program around your classes. ----
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];

class Speaker extends Listener {
  constructor(name) {
    super();
    this.name = name;
  }
  hear(train, text) {
    out.push(`${this.name}: ${train} ${text}`);
  }
}

class Screen extends Listener {
  constructor(name, station) {
    super();
    this.name = name;
    this.station = station;
  }
  hear(train, text) {
    out.push(`${this.name}: ${train} at ${this.station.platformOf(train)}`);
  }
}

let station = null;
for (const row of lines.slice(1)) {
  const [name, a, ...rest] = row.trim().split(" ");
  const [x, y, z] = rest.map(Number);
  let r = null;
  if (name === "station") station = new Station(Number(a));
  else if (name === "speaker") station.addListener(new Speaker(a));
  else if (name === "screen") station.addListener(new Screen(a, station));
  else if (name === "platform") r = station.addPlatform(a, x);
  else if (name === "plan") r = station.plan(a, x, y, z);
  else if (name === "delay") r = station.delay(a, x);
  else if (name === "cancel") r = station.cancel(a);
  else if (name === "where") r = station.platformOf(a);
  else if (name === "board") r = station.board(a).join(" ") || "-";
  else r = station.conflicts(a, x, y).join(" ") || "-";
  if (r !== null) out.push(typeof r === "boolean" ? (r ? "yes" : "no") : r);
}
console.log(out.join("\n"));
