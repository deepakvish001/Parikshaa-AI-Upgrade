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
    return new ToStep(); // TODO
  }
}

class ToStep {
  goTo(city) {
    return new DateStep();
  }
}

class DateStep {
  onDay(day) {
    return new OptionStep();
  }
}

class OptionStep {
  seat(kind) {
    return this;
  }

  meal(kind) {
    return this;
  }

  passenger(name) {
    return this;
  }

  build() {
    return new Ticket("", "", 0, "", "", []);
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
