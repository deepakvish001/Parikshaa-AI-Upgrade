class Room {
  #length;
  #width;
  #standing = true;
  constructor(name, length, width) {
    this.name = name;
    this.#length = length;
    this.#width = width;
  }
  area() {
    return this.#length * this.#width;
  }
  widen(metres) {
    this.#width += metres;
  }
  pullDown() {
    this.#standing = false;
  }
  isStanding() {
    return this.#standing;
  }
}

class House {
  #rooms = [];
  addRoom(name, length, width) {
    if (this.room(name)) return false;
    this.#rooms.push(new Room(name, length, width));
    return true;
  }
  room(name) {
    return this.#rooms.find((r) => r.name === name) ?? null;
  }
  area() {
    return this.#rooms.reduce((sum, r) => sum + r.area(), 0);
  }
  removeRoom(name) {
    const room = this.room(name);
    if (!room) return false;
    room.pullDown();
    this.#rooms = this.#rooms.filter((r) => r !== room);
    return true;
  }
  pullDown() {
    for (const r of this.#rooms) r.pullDown();
    this.#rooms = [];
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const houses = { a: new House(), b: new House() };
let held = null;
for (const row of rows.slice(1)) {
  const [name, which, roomName, x, y] = row.trim().split(" ");
  const h = houses[which];
  if (name === "add") out.push(h.addRoom(roomName, Number(x), Number(y)) ? "yes" : "no");
  else if (name === "remove") out.push(h.removeRoom(roomName) ? "yes" : "no");
  else if (name === "area") out.push(h.area());
  else if (name === "down") h.pullDown();
  else if (name === "look") out.push(!held ? "nowhere" : held.isStanding() ? "standing" : "gone");
  else {
    const room = h.room(roomName);
    if (!room) {
      out.push("none");
      continue;
    }
    if (name === "widen") room.widen(Number(x));
    else held = room;
    out.push(room.area());
  }
}
console.log(out.join("\n"));
