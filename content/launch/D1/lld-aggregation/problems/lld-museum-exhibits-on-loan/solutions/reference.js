class Exhibit {
  name() {
    throw new Error("write name in your class");
  }
  value() {
    throw new Error("write value in your class");
  }
}

class Room {
  #places;
  #loans = []; // { exhibit, lastDay }
  constructor(places) {
    this.#places = places;
  }
  isFull() {
    return this.#loans.length === this.#places;
  }
  takeIn(loan) {
    this.#loans.push(loan);
  }
  remove(loan) {
    this.#loans = this.#loans.filter((l) => l !== loan);
  }
  find(name) {
    return this.#loans.find((l) => l.exhibit.name() === name);
  }
  value() {
    return this.#loans.reduce((sum, l) => sum + l.exhibit.value(), 0);
  }
  giveBackUntil(day) {
    const back = this.#loans.filter((l) => l.lastDay <= day);
    this.#loans = this.#loans.filter((l) => l.lastDay > day);
    return back.map((l) => l.exhibit);
  }
}

class Museum {
  #rooms = new Map();
  openRoom(name, places) {
    if (this.#rooms.has(name)) return false;
    this.#rooms.set(name, new Room(places));
    return true;
  }
  #roomWith(exhibitName) {
    return [...this.#rooms.values()].find((room) => room.find(exhibitName));
  }
  show(exhibit, room, lastDay) {
    const target = this.#rooms.get(room);
    if (!target || target.isFull() || this.#roomWith(exhibit.name())) return false;
    target.takeIn({ exhibit, lastDay });
    return true;
  }
  move(exhibitName, room) {
    const old = this.#roomWith(exhibitName);
    const target = this.#rooms.get(room);
    if (!old || !target || target === old || target.isFull()) return false;
    const loan = old.find(exhibitName);
    old.remove(loan);
    target.takeIn(loan);
    return true;
  }
  value(room) {
    return this.#rooms.has(room) ? this.#rooms.get(room).value() : 0;
  }
  endDay(day) {
    return [...this.#rooms.values()].flatMap((room) => room.giveBackUntil(day));
  }
  closeRoom(name) {
    const room = this.#rooms.get(name);
    this.#rooms.delete(name);
    return room ? room.giveBackUntil(Infinity) : [];
  }
}

// ---- The program around your class. ----
class Piece extends Exhibit {
  constructor(name, price) {
    super();
    this.label = name;
    this.price = price;
  }
  name() {
    return this.label;
  }
  value() {
    return this.price;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const pieces = new Map();
const museum = new Museum();
const yes = (answer) => out.push(answer ? "yes" : "no");
const home = (back) => out.push(back.map((e) => (pieces.get(e.name()) === e ? e.name() : "copy")).join(" ") || "-");
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  const piece = pieces.get(a);
  if (name === "piece") {
    if (piece) out.push("taken");
    else pieces.set(a, new Piece(a, Number(b)));
  } else if ((name === "price" || name === "show") && !piece) out.push("unknown");
  else if (name === "price") piece.price = Number(b);
  else if (name === "open") yes(museum.openRoom(a, Number(b)));
  else if (name === "show") yes(museum.show(piece, b, Number(c)));
  else if (name === "move") yes(museum.move(a, b));
  else if (name === "value") out.push(museum.value(a));
  else if (name === "day") home(museum.endDay(Number(a)));
  else home(museum.closeRoom(a));
}
console.log(out.join("\n"));
