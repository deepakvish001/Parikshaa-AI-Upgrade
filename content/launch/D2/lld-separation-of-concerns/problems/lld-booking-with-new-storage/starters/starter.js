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

class OldBookings {
  // The old script. It works, but rules, list and sentences are one piece.
  constructor() {
    this.bookings = [];
  }

  book(id, room, start, end) {
    if (start >= end) return `${id} bad-time`;
    if (this.bookings.some((b) => b.id === id)) return `${id} same-id`;
    for (const b of this.bookings) {
      if (b.room === room && start < b.end && b.start < end) return `${id} clash`;
    }

    this.bookings.push(new Booking(id, room, start, end));
    return `${id} booked`;
  }

  cancel(id) {
    const at = this.bookings.findIndex((b) => b.id === id);
    if (at < 0) return `${id} unknown`;
    this.bookings.splice(at, 1);
    return `${id} cancelled`;
  }
}

class MemoryStore extends BookingStore {
  add(booking) {} // TODO
  remove(id) {}
  all() {
    return [];
  }
}

class BookingDesk {
  constructor(store) {}
  book(id, room, start, end) {
    return "";
  }

  move(id, start, end) {
    return "";
  }

  cancel(id) {
    return "";
  }

  day(room) {
    return [];
  }
}

class BookingScreen {
  constructor(desk, output) {}
  book(id, room, start, end) {}
  move(id, start, end) {}
  cancel(id) {}
  day(room) {}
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
