// A Clock has the methods now() and advance(minutes).
// An Alarm has the methods wakeAt(minute), off() and takeRings().

const DAY = 1440;

// a Clock
class WallClock {
  #now;
  constructor(start) {
    this.#now = start;
  }
  now() {
    return this.#now;
  }
  advance(minutes) {
    this.#now = (this.#now + minutes) % DAY;
  }
}

// a Clock and an Alarm
class AlarmClock {
  #now;
  #wake = null;
  #rings = 0;
  constructor(start) {
    this.#now = start;
  }
  now() {
    return this.#now;
  }
  advance(minutes) {
    if (this.#wake !== null) {
      const first = ((this.#wake - this.#now - 1 + DAY) % DAY) + 1;
      if (minutes >= first) this.#rings += 1 + Math.floor((minutes - first) / DAY);
    }
    this.#now = (this.#now + minutes) % DAY;
  }
  wakeAt(minute) {
    this.#wake = minute;
  }
  off() {
    this.#wake = null;
  }
  takeRings() {
    const taken = this.#rings;
    this.#rings = 0;
    return taken;
  }
}

class House {
  #clocks = [];
  #alarms = [];
  addClock(clock) {
    this.#clocks.push(clock);
  }
  addAlarm(alarm) {
    this.#alarms.push(alarm);
  }
  advance(minutes) {
    for (const clock of this.#clocks) clock.advance(minutes);
  }
  times() {
    return this.#clocks.map((clock) => clock.now());
  }
  rings() {
    return this.#alarms.reduce((sum, alarm) => sum + alarm.takeRings(), 0);
  }
}

// ---- The program around your classes. ----
class SlowClock {
  constructor(start) {
    this.time = start;
  }
  now() {
    return this.time;
  }
  advance(minutes) {
    this.time = (this.time + Math.floor(minutes / 2)) % 1440;
  }
}

class DoorBell {
  constructor() {
    this.pressed = 0;
  }
  wakeAt(minute) {}
  off() {}
  takeRings() {
    const taken = this.pressed;
    this.pressed = 0;
    return taken;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const house = new House();
const devices = new Map();
for (const row of rows.slice(1)) {
  const [word, name, number, where] = row.trim().split(" ");
  const n = Number(number);
  const device = devices.get(name);
  if (word === "wall" || word === "slow") {
    devices.set(name, word === "wall" ? new WallClock(n) : new SlowClock(n));
    house.addClock(devices.get(name));
  } else if (word === "bell") {
    devices.set(name, new DoorBell());
    house.addAlarm(devices.get(name));
  } else if (word === "alarm") {
    const both = new AlarmClock(n);
    devices.set(name, both);
    if (where !== "alarms") house.addClock(both);
    if (where !== "clocks") house.addAlarm(both);
  } else if (word === "press") device.pressed++;
  else if (word === "wake") device.wakeAt(n);
  else if (word === "off") device.off();
  else if (word === "move") device.advance(n);
  else if (word === "now") out.push(device.now());
  else if (word === "advance") house.advance(Number(name));
  else if (word === "times") out.push(house.times().join(" ") || "-");
  else out.push(house.rings());
}
console.log(out.join("\n"));
