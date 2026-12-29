class Motor {
  open() {
    throw new Error("write open in your class");
  }

  close() {
    throw new Error("write close in your class");
  }

  stop() {
    throw new Error("write stop in your class");
  }
}

class Timer {
  after(seconds) {
    throw new Error("write after in your class");
  }
}

class LiftDoor {
  constructor(motor, timer, travel, hold) {} // TODO: the door, and a class for each state
  call() {}
  close() {}
  block() {}
  clear() {}
  reset() {}
  timeUp(number) {}
  state() {
    return "";
  }
}

// ---- The program around your classes. ----
const world = { time: 0, number: 0, timers: [], doors: new Map() };

function pass(seconds) {
  const end = world.time + seconds;
  for (;;) {
    let first = null;
    // timers stand in the order of their numbers, so an equal time keeps the earlier one
    for (const t of world.timers) if (t.when <= end && (first === null || t.when < first.when)) first = t;
    if (first === null) break;
    world.timers.splice(world.timers.indexOf(first), 1);
    world.time = first.when;
    world.doors.get(first.who).timeUp(first.number);
  }

  world.time = end;
}

class LoggedMotor extends Motor {
  log = [];
  open() {
    this.log.push("open@" + world.time);
  }

  close() {
    this.log.push("close@" + world.time);
  }

  stop() {
    this.log.push("stop@" + world.time);
  }
}

class WorldTimer extends Timer {
  constructor(who) {
    super();
    this.who = who;
  }

  after(seconds) {
    world.number += 1;
    world.timers.push({ when: world.time + seconds, number: world.number, who: this.who });
    return world.number;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const motors = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [name, who, travel, hold] = row.trim().split(" ");
  if (name === "door") {
    motors.set(who, new LoggedMotor());
    world.doors.set(who, new LiftDoor(motors.get(who), new WorldTimer(who), Number(travel), Number(hold)));
  } else if (name === "wait") pass(Number(who));
  else if (name === "motor") {
    out.push(motors.get(who).log.join(" ") || "-");
    motors.get(who).log = [];
  } else if (name === "state") out.push(world.doors.get(who).state());
  else world.doors.get(who)[name]();
}

console.log(out.join("\n"));
