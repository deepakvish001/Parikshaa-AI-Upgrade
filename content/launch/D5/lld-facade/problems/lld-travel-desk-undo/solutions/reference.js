const out = [];

class Trains {
  #last = 100;
  #tickets = new Map();
  free = 0;
  book(people) {
    if (people > this.free) {
      out.push("train no");
      return 0;
    }
    this.free -= people;
    this.#tickets.set(++this.#last, people);
    out.push(`train ${this.#last} for ${people}`);
    return this.#last;
  }
  cancel(ticket) {
    this.free += this.#tickets.get(ticket) ?? 0;
    out.push(`train ${ticket} back`);
  }
}

class Hotel {
  #last = 200;
  #keys = new Map();
  free = 0;
  reserve(rooms) {
    if (rooms > this.free) {
      out.push("room no");
      return 0;
    }
    this.free -= rooms;
    this.#keys.set(++this.#last, rooms);
    out.push(`room ${this.#last} for ${rooms}`);
    return this.#last;
  }
  release(key) {
    this.free += this.#keys.get(key) ?? 0;
    out.push(`room ${key} back`);
  }
}

class Cabs {
  #last = 300;
  free = 0;
  send() {
    if (this.free === 0) {
      out.push("cab no");
      return 0;
    }
    this.free--;
    out.push(`cab ${++this.#last}`);
    return this.#last;
  }
  callOff(cab) {
    this.free++;
    out.push(`cab ${cab} back`);
  }
}

class TravelDesk {
  #trains;
  #hotel;
  #cabs;
  #booked = 0;
  #stepsBack = new Map();
  constructor(trains, hotel, cabs) {
    this.#trains = trains;
    this.#hotel = hotel;
    this.#cabs = cabs;
  }
  book(people) {
    const back = [];
    const problem = this.#takeAll(people, back);
    if (problem) {
      this.#giveBack(back);
      return problem;
    }
    this.#stepsBack.set(++this.#booked, back);
    return `trip-${this.#booked}`;
  }
  cancel(trip) {
    const back = this.#stepsBack.get(trip);
    if (!back) return false;
    this.#stepsBack.delete(trip);
    this.#giveBack(back);
    return true;
  }
  #takeAll(people, back) {
    const ticket = this.#trains.book(people);
    if (ticket === 0) return "no-train";
    back.push(() => this.#trains.cancel(ticket));
    const key = this.#hotel.reserve(Math.ceil(people / 2));
    if (key === 0) return "no-room";
    back.push(() => this.#hotel.release(key));
    for (let left = people; left > 0; left -= 4) {
      const cab = this.#cabs.send();
      if (cab === 0) return "no-cab";
      back.push(() => this.#cabs.callOff(cab));
    }
    return "";
  }
  #giveBack(back) {
    while (back.length > 0) back.pop()();
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const [trains, hotel, cabs] = [new Trains(), new Hotel(), new Cabs()];
const desks = { a: new TravelDesk(trains, hotel, cabs), b: new TravelDesk(trains, hotel, cabs) };
for (const row of rows.slice(1)) {
  const [command, ...a] = row.trim().split(" ");
  if (command === "stock") {
    trains.free += Number(a[0]);
    hotel.free += Number(a[1]);
    cabs.free += Number(a[2]);
  } else if (command === "trip") {
    const word = desks[a[0]].book(Number(a[1]));
    out.push(word);
  } else if (command === "cancel") {
    const ok = desks[a[0]].cancel(Number(a[1]));
    out.push(ok ? "cancelled" : "refused");
  } else out.push(`${trains.free} ${hotel.free} ${cabs.free}`);
}
console.log(out.join("\n"));
