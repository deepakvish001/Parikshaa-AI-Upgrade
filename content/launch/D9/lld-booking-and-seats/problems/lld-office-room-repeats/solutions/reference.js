class Repeat {
  days(first) {
    throw new Error("write days in your class");
  }
}

class Once extends Repeat {
  days(first) {
    return [first];
  }
}

class Every extends Repeat {
  #gap;
  #times;
  constructor(gap, times) {
    super();
    this.#gap = gap;
    this.#times = times;
  }
  days(first) {
    return Array.from({ length: this.#times }, (_, i) => first + i * this.#gap);
  }
}

class Room {
  #calendar = new Map();
  entries(day) {
    return this.#calendar.get(day) ?? [];
  }
  isFree(day, start, end) {
    return this.entries(day).every((e) => end <= e.start || e.end <= start);
  }
  put(day, entry) {
    this.#calendar.set(day, [...this.entries(day), entry].sort((a, b) => a.start - b.start));
  }
  drop(day, number) {
    this.#calendar.set(day, this.entries(day).filter((e) => e.number !== number));
  }
}

class RoomBooker {
  #rooms = new Map();
  #bookings = new Map();
  addRoom(room) {
    if (this.#rooms.has(room)) return false;
    this.#rooms.set(room, new Room());
    return true;
  }
  book(room, repeat, first, start, end) {
    const place = this.#rooms.get(room);
    if (!place) return 0;
    const days = new Set(repeat.days(first));
    for (const day of days) if (!place.isFree(day, start, end)) return 0;
    const number = this.#bookings.size + 1;
    for (const day of days) place.put(day, { start, end, number });
    this.#bookings.set(number, { place, days });
    return number;
  }
  skipDay(number, day) {
    const booking = this.#bookings.get(number);
    if (!booking || !booking.days.delete(day)) return false;
    booking.place.drop(day, number);
    return true;
  }
  cancel(number) {
    const booking = this.#bookings.get(number);
    if (!booking) return 0;
    for (const day of booking.days) booking.place.drop(day, number);
    const gone = booking.days.size;
    booking.days.clear();
    return gone;
  }
  busy(room, day) {
    const entries = this.#rooms.get(room)?.entries(day) ?? [];
    return entries.map((e) => `${e.start}-${e.end}#${e.number}`);
  }
  free(day, start, end) {
    return [...this.#rooms].filter(([, room]) => room.isFree(day, start, end)).map(([name]) => name);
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
