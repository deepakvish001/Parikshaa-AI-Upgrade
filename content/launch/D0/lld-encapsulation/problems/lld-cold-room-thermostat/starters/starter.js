class Thermostat {
  constructor(low, high) {} // TODO
  read(degrees) {
    return false;
  }

  setLimits(low, high) {
    return false;
  }

  current() {
    return 0;
  }

  badReadings() {
    return 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rooms = new Map();
for (const row of rows.slice(1)) {
  const [name, who, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (name === "room") {
    rooms.set(who, new Thermostat(a, b));
    continue;
  }

  const room = rooms.get(who);
  if (name === "read") out.push(room.read(a) ? "yes" : "no");
  else if (name === "limits") out.push(room.setLimits(a, b) ? "yes" : "no");
  else out.push(name === "now" ? room.current() : room.badReadings());
}

console.log(out.join("\n"));
