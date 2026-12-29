class Teacher {
  #name;
  #room = null;
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  room() {
    return this.#room;
  }
  take(room) {
    if (this.#room === room) return false;
    this.leave();
    this.#room = room;
    room.assign(this);
    return true;
  }
  leave() {
    if (this.#room === null) return false;
    const old = this.#room;
    this.#room = null;
    old.clear();
    return true;
  }
}

class Room {
  #name;
  #teacher = null;
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  teacher() {
    return this.#teacher;
  }
  assign(teacher) {
    if (this.#teacher === teacher) return false;
    this.clear();
    this.#teacher = teacher;
    teacher.take(this);
    return true;
  }
  clear() {
    if (this.#teacher === null) return false;
    const old = this.#teacher;
    this.#teacher = null;
    old.leave();
    return true;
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
