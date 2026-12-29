class Teacher {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  room() {
    return null;
  }

  take(room) {
    return false;
  }

  leave() {
    return false;
  }
}

class Room {
  constructor(name) {}
  name() {
    return "";
  }

  teacher() {
    return null;
  }

  assign(teacher) {
    return false;
  }

  clear() {
    return false;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const teachers = new Map();
const rooms = new Map();
const teacher = (name) => teachers.get(name) || teachers.set(name, new Teacher(name)).get(name);
const room = (name) => rooms.get(name) || rooms.set(name, new Room(name)).get(name);
const word = (done) => out.push(done ? "yes" : "no");
const partner = (x) => out.push(x === null ? "-" : x.name());
for (const row of rows.slice(1)) {
  const [what, a, b] = row.trim().split(" ");
  if (what === "take") word(teacher(a).take(room(b)));
  else if (what === "assign") word(room(a).assign(teacher(b)));
  else if (what === "leave") word(teacher(a).leave());
  else if (what === "clear") word(room(a).clear());
  else if (what === "room") partner(teacher(a).room());
  else partner(room(a).teacher());
}

console.log(out.join("\n"));
