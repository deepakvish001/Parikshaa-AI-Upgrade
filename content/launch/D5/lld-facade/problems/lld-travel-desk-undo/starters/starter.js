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
  constructor(trains, hotel, cabs) {} // TODO
  book(people) {
    return "";
  }

  cancel(trip) {
    return false;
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
