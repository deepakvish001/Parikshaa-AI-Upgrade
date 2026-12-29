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
  #students;
  #fees;
  #seating;
  #papers;
  constructor(students, fees, seating, papers) {
    this.#students = students;
    this.#fees = fees;
    this.#seating = seating;
    this.#papers = papers;
  }
  #problem(roll) {
    if (this.#students.classOf(roll) === 0) return "unknown";
    return this.#fees.due(roll) > 0 ? "fees" : "";
  }
  arrive(roll) {
    const problem = this.#problem(roll);
    if (problem) return problem;
    let seat = this.#seating.seatOf(roll);
    if (seat === 0) {
      if (this.#seating.free() === 0) return "full";
      seat = this.#seating.give(roll);
    }
    return `seat ${seat} paper ${this.#papers.paperFor(this.#students.classOf(roll), seat)}`;
  }
  arriveGroup(rolls) {
    if (rolls.some((roll) => this.#problem(roll))) return false;
    const waiting = rolls.filter((roll) => this.#seating.seatOf(roll) === 0);
    if (waiting.length > this.#seating.free()) return false;
    for (const roll of waiting) this.#seating.give(roll);
    return true;
  }
  leave(roll) {
    if (this.#seating.seatOf(roll) === 0) return false;
    this.#seating.giveBack(roll);
    return true;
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
