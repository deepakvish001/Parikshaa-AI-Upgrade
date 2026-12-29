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

class DoorState {
  enter(door) {}
  call(door) {}
  close(door) {}
  block(door) {}
  clear(door) {}
  reset(door) {}
  timeUp(door) {}
}

class Closed extends DoorState {
  name = "closed";
  enter(door) {
    door.interrupted = 0;
  }
  call(door) {
    door.go(new Opening());
  }
}

class Opening extends DoorState {
  name = "opening";
  enter(door) {
    door.motor.open();
    door.waitFor(door.travel);
  }
  timeUp(door) {
    door.motor.stop();
    if (door.interrupted >= 3) door.go(new Alarm());
    else door.standOpen();
  }
}

class Open extends DoorState {
  name = "open";
  enter(door) {
    door.waitFor(door.hold);
  }
  call(door) {
    door.waitFor(door.hold);
  }
  close(door) {
    door.go(new Closing());
  }
  block(door) {
    door.go(new Held());
  }
  timeUp(door) {
    door.go(new Closing());
  }
}

class Held extends DoorState {
  name = "held";
  clear(door) {
    door.go(new Open());
  }
}

class Closing extends DoorState {
  name = "closing";
  enter(door) {
    door.motor.close();
    door.waitFor(door.travel);
  }
  call(door) {
    door.go(new Opening());
  }
  block(door) {
    door.interrupted += 1;
    door.go(new Opening());
  }
  timeUp(door) {
    door.motor.stop();
    door.go(new Closed());
  }
}

class Alarm extends DoorState {
  name = "alarm";
  reset(door) {
    door.interrupted = 0;
    door.standOpen();
  }
}

class LiftDoor {
  #timer;
  #blocked = false;
  #waited = null;
  #now;
  constructor(motor, timer, travel, hold) {
    this.motor = motor;
    this.#timer = timer;
    this.travel = travel;
    this.hold = hold;
    this.go(new Closed());
  }
  // For the states.
  go(state) {
    this.#waited = null;
    this.#now = state;
    state.enter(this);
  }
  waitFor(seconds) {
    this.#waited = this.#timer.after(seconds);
  }
  standOpen() {
    this.go(this.#blocked ? new Held() : new Open());
  }
  // The events.
  call() {
    this.#now.call(this);
  }
  close() {
    this.#now.close(this);
  }
  block() {
    this.#blocked = true;
    this.#now.block(this);
  }
  clear() {
    this.#blocked = false;
    this.#now.clear(this);
  }
  reset() {
    this.#now.reset(this);
  }
  timeUp(number) {
    if (number === this.#waited) this.#now.timeUp(this);
  }
  state() {
    return this.#now.name;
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
