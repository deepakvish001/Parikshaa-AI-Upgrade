class Booking {
  constructor(id, room, start, end) {
    this.id = id;
    this.room = room;
    this.start = start;
    this.end = end;
  }
}

class BookingStore {
  add(booking) {
    throw new Error("write add in your class");
  }
  remove(id) {
    throw new Error("write remove in your class");
  }
  all() {
    throw new Error("write all in your class");
  }
}

class Output {
  line(text) {
    throw new Error("write line in your class");
  }
}

class MemoryStore extends BookingStore {
  #bookings = [];
  add(booking) {
    this.#bookings.push(booking);
  }
  remove(id) {
    this.#bookings = this.#bookings.filter((b) => b.id !== id);
  }
  all() {
    return [...this.#bookings];
  }
}

class BookingDesk {
  #store;
  constructor(store) {
    this.#store = store;
  }
  book(id, room, start, end) {
    if (start >= end) return "bad-time";
    if (this.#find(id)) return "same-id";
    const wanted = new Booking(id, room, start, end);
    if (this.#clashes(wanted)) return "clash";
    this.#store.add(wanted);
    return "booked";
  }
  move(id, start, end) {
    const old = this.#find(id);
    if (!old) return "unknown";
    if (start >= end) return "bad-time";
    const wanted = new Booking(id, old.room, start, end);
    if (this.#clashes(wanted)) return "clash";
    this.#store.remove(id);
    this.#store.add(wanted);
    return "moved";
  }
  cancel(id) {
    if (!this.#find(id)) return "unknown";
    this.#store.remove(id);
    return "cancelled";
  }
  day(room) {
    return this.#store
      .all()
      .filter((b) => b.room === room)
      .sort((a, b) => a.start - b.start);
  }
  #find(id) {
    return this.#store.all().find((b) => b.id === id);
  }
  #clashes(wanted) {
    return this.day(wanted.room).some((b) => b.id !== wanted.id && b.start < wanted.end && wanted.start < b.end);
  }
}

class BookingScreen {
  #desk;
  #output;
  constructor(desk, output) {
    this.#desk = desk;
    this.#output = output;
  }
  book(id, room, start, end) {
    this.#output.line(`${id} ${this.#desk.book(id, room, start, end)}`);
  }
  move(id, start, end) {
    this.#output.line(`${id} ${this.#desk.move(id, start, end)}`);
  }
  cancel(id) {
    this.#output.line(`${id} ${this.#desk.cancel(id)}`);
  }
  day(room) {
    const bookings = this.#desk.day(room);
    for (const b of bookings) this.#output.line(`${room} ${b.start}-${b.end} ${b.id}`);
    if (bookings.length === 0) this.#output.line(`${room} free`);
  }
}

// ---- The program around your classes. ----
class RowStore extends BookingStore {
  rows = [];
  add(b) {
    this.rows.unshift(`${b.id} ${b.room} ${b.start} ${b.end}`);
  }
  remove(id) {
    this.rows = this.rows.filter((row) => row.split(" ")[0] !== id);
  }
  all() {
    return this.rows.map((row) => {
      const [id, room, start, end] = row.split(" ");
      return new Booking(id, room, Number(start), Number(end));
    });
  }
}

const out = [];

class NumberedOutput extends Output {
  lines = 0;
  line(text) {
    this.lines++;
    out.push(`${this.lines} ${text}`);
  }
}

const input = require("fs").readFileSync(0, "utf8").trim().split("\n");
const stores = { memory: new MemoryStore(), rows: new RowStore() };
const output = new NumberedOutput();
let store = stores.memory;
let screen = new BookingScreen(new BookingDesk(store), output);
let phone = new BookingDesk(store);
for (const text of input.slice(1)) {
  const [name, ...a] = text.trim().split(" ");
  if (name === "use") {
    store = stores[a[0]];
    screen = new BookingScreen(new BookingDesk(store), output);
    phone = new BookingDesk(store);
  } else if (name === "book") screen.book(a[0], a[1], Number(a[2]), Number(a[3]));
  else if (name === "move") screen.move(a[0], Number(a[1]), Number(a[2]));
  else if (name === "cancel") screen.cancel(a[0]);
  else if (name === "day") screen.day(a[0]);
  else if (name === "phone") out.push(`phone ${phone.book(a[0], a[1], Number(a[2]), Number(a[3]))}`);
  else {
    const got = store.all();
    const ids = got.map((b) => b.id).sort();
    out.push(`raw ${ids.join(" ") || "-"}`);
    got.length = 0;
  }
}
console.log(out.join("\n"));
