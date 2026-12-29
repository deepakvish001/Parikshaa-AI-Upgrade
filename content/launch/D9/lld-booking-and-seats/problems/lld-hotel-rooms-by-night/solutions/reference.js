class Tariff {
  nightPrice(base, day) {
    throw new Error("write nightPrice in your class");
  }
}

class RoomType {
  #rooms;
  #taken = new Map();
  constructor(rooms, base) {
    this.#rooms = rooms;
    this.base = base;
  }
  free(day) {
    return this.#rooms - (this.#taken.get(day) ?? 0);
  }
  take(day, count) {
    this.#taken.set(day, (this.#taken.get(day) ?? 0) + count);
  }
}

class Booking {
  #type;
  #nights = new Map();
  constructor(type) {
    this.#type = type;
  }
  fits(arrive, leave) {
    for (let day = arrive; day < leave; day++) {
      if (!this.#nights.has(day) && this.#type.free(day) === 0) return false;
    }
    return true;
  }
  moveTo(arrive, leave, tariff) {
    const old = this.#nights;
    this.#nights = new Map();
    for (const day of old.keys()) this.#type.take(day, -1);
    for (let day = arrive; day < leave; day++) {
      this.#type.take(day, 1);
      this.#nights.set(day, old.get(day) ?? tariff.nightPrice(this.#type.base, day));
    }
  }
  prices() {
    return [...this.#nights.values()];
  }
}

class Hotel {
  #tariff;
  #types = new Map();
  #bookings = new Map();
  #last = 0;
  constructor(tariff) {
    this.#tariff = tariff;
  }
  addType(type, rooms, base) {
    if (this.#types.has(type)) return false;
    this.#types.set(type, new RoomType(rooms, base));
    return true;
  }
  setTariff(tariff) {
    this.#tariff = tariff;
  }
  free(type, arrive, leave) {
    const rooms = this.#types.get(type);
    if (rooms === undefined) return 0;
    let least = rooms.free(arrive);
    for (let day = arrive; day < leave; day++) least = Math.min(least, rooms.free(day));
    return least;
  }
  book(type, arrive, leave) {
    if (this.free(type, arrive, leave) === 0) return 0;
    this.#bookings.set(++this.#last, new Booking(this.#types.get(type)));
    this.change(this.#last, arrive, leave);
    return this.#last;
  }
  change(number, arrive, leave) {
    const booking = this.#bookings.get(number);
    if (booking === undefined || !booking.fits(arrive, leave)) return false;
    booking.moveTo(arrive, leave, this.#tariff);
    return true;
  }
  cancel(number) {
    const booking = this.#bookings.get(number);
    if (booking === undefined) return false;
    booking.moveTo(0, 0, this.#tariff);
    return this.#bookings.delete(number);
  }
  prices(number) {
    return this.#bookings.get(number)?.prices() ?? [];
  }
}

// ---- The program around your classes. ----
class Plain extends Tariff {
  nightPrice(base, day) {
    return base;
  }
}

class Season extends Tariff {
  constructor(first, last, percent) {
    super();
    Object.assign(this, { first, last, percent });
  }
  nightPrice(base, day) {
    return base + (this.first <= day && day <= this.last ? Math.floor((base * this.percent) / 100) : 0);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const hotel = new Hotel(new Plain());
const word = (ok) => (ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, type, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (name === "plain") hotel.setTariff(new Plain());
  else if (name === "season") hotel.setTariff(new Season(Number(type), a, b));
  else if (name === "type") out.push(word(hotel.addType(type, a, b)));
  else if (name === "free") out.push(hotel.free(type, a, b));
  else if (name === "book") out.push(hotel.book(type, a, b));
  else if (name === "change") out.push(word(hotel.change(Number(type), a, b)));
  else if (name === "cancel") out.push(word(hotel.cancel(Number(type))));
  else {
    const prices = hotel.prices(Number(type));
    out.push(prices.join(" ") || "-");
    prices.length = 0;
  }
}
console.log(out.join("\n"));
