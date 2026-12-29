class DoorState {
  name() {
    throw new Error("write name in your class");
  }

  open() {
    return null;
  }

  close() {
    return null;
  }

  lock() {
    return null;
  }

  unlock() {
    return null;
  }
}

class OpenState extends DoorState {
  name() {
    return ""; // TODO: the name and the allowed actions
  }
}

class ClosedState extends DoorState {
  name() {
    return "";
  }
}

class LockedState extends DoorState {
  name() {
    return "";
  }
}

class Door {
  constructor(start) {}
  open() {
    return false;
  }

  close() {
    return false;
  }

  lock() {
    return false;
  }

  unlock() {
    return false;
  }

  state() {
    return "";
  }
}

// ---- The program around your classes. ----
class JammedState extends DoorState {
  constructor(pulls) {
    super();
    this.pulls = pulls;
  }

  name() {
    return "jammed";
  }

  open() {
    this.pulls -= 1;
    return this.pulls === 0 ? new OpenState() : null;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const kinds = { open: OpenState, closed: ClosedState, locked: LockedState };
const doors = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [name, who, extra] = row.trim().split(" ");
  if (name === "door") doors.set(who, new Door(new kinds[extra]()));
  else if (name === "jammed") doors.set(who, new Door(new JammedState(Number(extra))));
  else if (name === "state") out.push(doors.get(who).state());
  else out.push(doors.get(who)[name]() ? "yes" : "no");
}

console.log(out.join("\n"));
