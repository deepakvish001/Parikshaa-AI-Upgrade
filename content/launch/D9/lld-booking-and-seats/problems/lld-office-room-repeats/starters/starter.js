class Repeat {
  days(first) {
    throw new Error("write days in your class");
  }
}

class Once extends Repeat {
  days(first) {
    return [];
  }
}

class Every extends Repeat {
  constructor(gap, times) {
    super(); // TODO
  }

  days(first) {
    return [];
  }
}

class RoomBooker {
  addRoom(room) {
    return false;
  }

  book(room, repeat, first, start, end) {
    return 0;
  }

  skipDay(number, day) {
    return false;
  }

  cancel(number) {
    return 0;
  }

  busy(room, day) {
    return [];
  }

  free(day, start, end) {
    return [];
  }
}

// ---- The program around your classes. ----
class Rota extends Repeat {
  offsets = [];
  list = [];
  days(first) {
    this.list.length = 0;
    for (const d of this.offsets) this.list.push(first + d);
    return this.list;
  }
}

const show = (x) => (x === true ? "yes" : x === false ? "no" : Array.isArray(x) ? x.join(" ") || "-" : x);
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const desk = new RoomBooker();
const rota = new Rota();
for (const row of rows.slice(1)) {
  const [name, ...w] = row.trim().split(" ");
  const n = w.map(Number);
  if (name === "room") out.push(show(desk.addRoom(w[0])));
  else if (name === "skip") out.push(show(desk.skipDay(n[0], n[1])));
  else if (name === "cancel") out.push(desk.cancel(n[0]));
  else if (name === "busy") out.push(show(desk.busy(w[0], n[1])));
  else if (name === "free") out.push(show(desk.free(...n)));
  else {
    rota.offsets = n.slice(5);
    const repeat = name === "once" ? new Once() : name === "every" ? new Every(n[4], n[5]) : rota;
    out.push(desk.book(w[0], repeat, n[1], n[2], n[3]));
  }
}

console.log(out.join("\n"));
