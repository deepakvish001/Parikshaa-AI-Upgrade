const out = [];

class Students {
  constructor() {
    this.classes = new Map();
  }

  classOf(roll) {
    return this.classes.get(roll) ?? 0;
  }
}

class Fees {
  constructor() {
    this.dues = new Map();
  }

  due(roll) {
    return this.dues.get(roll) ?? 0;
  }
}

class Seating {
  #taken = new Map();
  #seats;
  constructor(size) {
    this.#seats = Array(size + 1).fill(false); // true = taken
    this.#seats[0] = true;
  }

  seatOf(roll) {
    return this.#taken.get(roll) ?? 0;
  }

  free() {
    return this.#seats.filter((taken) => !taken).length;
  }

  give(roll) {
    const seat = this.#seats.indexOf(false);
    this.#seats[seat] = true;
    this.#taken.set(roll, seat);
    out.push(`give ${roll} ${seat}`);
    return seat;
  }

  giveBack(roll) {
    const seat = this.#taken.get(roll);
    this.#taken.delete(roll);
    this.#seats[seat] = false;
    out.push(`back ${roll} ${seat}`);
  }
}

class Papers {
  paperFor(klass, seat) {
    return `${klass}${"abc"[seat % 3]}`;
  }
}

class ExamDesk {
  constructor(students, fees, seating, papers) {} // TODO
  arrive(roll) {
    return "";
  }

  arriveGroup(rolls) {
    return false;
  }

  leave(roll) {
    return false;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
let students, fees, seating, desks;
for (const row of rows.slice(1)) {
  const [command, ...rest] = row.trim().split(" ");
  const desk = desks?.[rest[0]];
  const n = rest.filter((x) => x !== "a" && x !== "b").map(Number);
  let word = null;
  if (command === "hall") {
    [students, fees, seating] = [new Students(), new Fees(), new Seating(n[0])];
    const papers = new Papers();
    desks = {
      a: new ExamDesk(students, fees, seating, papers),
      b: new ExamDesk(students, fees, seating, papers),
    };
  } else if (command === "student") students.classes.set(n[0], n[1]);
  else if (command === "owes") fees.dues.set(n[0], n[1]);
  else if (command === "office") {
    if (students.classOf(n[0]) && !seating.seatOf(n[0]) && seating.free()) seating.give(n[0]);
  } else if (command === "arrive") word = desk.arrive(n[0]);
  else if (command === "group") word = desk.arriveGroup(n) ? "seated" : "refused";
  else if (command === "leave") word = desk.leave(n[0]) ? "left" : "refused";
  else word = seating.free();
  if (word !== null) out.push(word);
}

console.log(out.join("\n"));
