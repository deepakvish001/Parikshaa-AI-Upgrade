class Ticket {
  #trip;
  #passengers;
  constructor(from, to, day, seat, meal, passengers) {
    this.#trip = `${from} ${to} day ${day} seat ${seat} meal ${meal}`;
    this.#passengers = [...passengers];
  }
  show() {
    return `${this.#trip} for ${this.#passengers.join(" ") || "-"}`;
  }
}

class FromStep {
  leaveFrom(city) {
    return new ToStep(city);
  }
}

class ToStep {
  #from;
  constructor(from) {
    this.#from = from;
  }
  goTo(city) {
    if (city === this.#from) throw new Error("the trip must end in another city");
    return new DateStep(this.#from, city);
  }
}

class DateStep {
  #from;
  #to;
  constructor(from, to) {
    this.#from = from;
    this.#to = to;
  }
  onDay(day) {
    return new OptionStep({ from: this.#from, to: this.#to, day, seat: "sleeper", meal: "none", passengers: [] });
  }
}

class OptionStep {
  #parts;
  constructor(parts) {
    this.#parts = parts;
  }
  seat(kind) {
    return new OptionStep({ ...this.#parts, seat: kind });
  }
  meal(kind) {
    return new OptionStep({ ...this.#parts, meal: kind });
  }
  passenger(name) {
    return new OptionStep({ ...this.#parts, passengers: [...this.#parts.passengers, name] });
  }
  build() {
    const { from, to, day, seat, meal, passengers } = this.#parts;
    return new Ticket(from, to, day, seat, meal, passengers);
  }
}

// ---- The program around your classes. ----
const METHODS = { leave: "leaveFrom", go: "goTo", day: "onDay", ticket: "build" };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const steps = {};
for (const s of "abcdef") steps[s] = new FromStep();
for (const row of rows.slice(1)) {
  const [name, s, t, word] = row.trim().split(" ");
  if (name === "start") {
    steps[s] = new FromStep();
    continue;
  }
  const method = METHODS[name] ?? name;
  if (typeof steps[s][method] !== "function") {
    out.push("not-now");
    continue;
  }
  try {
    if (name === "ticket") out.push(steps[s].build().show());
    else steps[t] = steps[s][method](name === "day" ? Number(word) : word);
  } catch (e) {
    out.push("refused");
  }
}
console.log(out.join("\n"));
