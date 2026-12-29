// A Clock has the methods now() and advance(minutes).
// An Alarm has the methods wakeAt(minute), off() and takeRings().

// a Clock
class WallClock {
  constructor(start) {} // TODO
  now() {
    return 0;
  }

  advance(minutes) {}
}

// a Clock and an Alarm
class AlarmClock {
  constructor(start) {}
  now() {
    return 0;
  }

  advance(minutes) {}
  wakeAt(minute) {}
  off() {}
  takeRings() {
    return 0;
  }
}

class House {
  addClock(clock) {}
  addAlarm(alarm) {}
  advance(minutes) {}
  times() {
    return [];
  }

  rings() {
    return 0;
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
