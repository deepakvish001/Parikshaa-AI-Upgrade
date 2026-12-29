class Listener {
  hear(train, text) {
    throw new Error("write hear in your class");
  }
}

class Station {
  constructor(gap) {} // TODO
  addPlatform(name, coaches) {
    return false;
  }

  addListener(listener) {}
  plan(train, coaches, arrival, departure) {
    return "";
  }

  delay(train, minutes) {
    return "";
  }

  cancel(train) {
    return false;
  }

  platformOf(train) {
    return "";
  }

  board(platform) {
    return [];
  }

  conflicts(platform, arrival, departure) {
    return [];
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
