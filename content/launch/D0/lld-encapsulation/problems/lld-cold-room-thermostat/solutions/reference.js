class Thermostat {
  #low;
  #high;
  #temperature;
  #bad = 0;
  constructor(low, high) {
    this.#low = low;
    this.#high = high;
    this.#temperature = low;
  }
  #keep(degrees) {
    this.#temperature = Math.max(this.#low, Math.min(this.#high, degrees));
  }
  read(degrees) {
    this.#keep(degrees);
    const good = this.#temperature === degrees;
    if (!good) this.#bad++;
    return good;
  }
  setLimits(low, high) {
    if (low > high) return false;
    this.#low = low;
    this.#high = high;
    this.#keep(this.#temperature);
    return true;
  }
  current() {
    return this.#temperature;
  }
  badReadings() {
    return this.#bad;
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
