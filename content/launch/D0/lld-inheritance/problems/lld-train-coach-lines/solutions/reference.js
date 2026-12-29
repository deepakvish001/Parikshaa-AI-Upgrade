class Coach {
  #name;
  #seats;
  constructor(name, seats) {
    this.#name = name;
    this.#seats = seats;
  }
  seats() {
    return this.#seats;
  }
  describe() {
    return [`seats:${this.#seats}`];
  }
  card() {
    const lines = this.describe();
    return [this.#name, lines.length, ...lines].join(" ");
  }
  change(key, value) {
    if (key !== "seats" || value < 1 || value > 100) return false;
    this.#seats = value;
    return true;
  }
}

class SleeperCoach extends Coach {
  #berths;
  constructor(name, seats, berths) {
    super(name, seats);
    this.#berths = berths;
  }
  describe() {
    return [...super.describe(), `berths:${this.#berths}`];
  }
  change(key, value) {
    if (key === "berths") {
      if (value < 1 || value > this.seats()) return false;
      this.#berths = value;
      return true;
    }
    if (key === "seats" && value < this.#berths) return false;
    return super.change(key, value);
  }
}

class AcCoach extends SleeperCoach {
  #degrees;
  constructor(name, seats, berths, degrees) {
    super(name, seats, berths);
    this.#degrees = degrees;
  }
  describe() {
    return [...super.describe(), `degrees:${this.#degrees}`];
  }
  change(key, value) {
    if (key !== "degrees") return super.change(key, value);
    if (value < 16 || value > 30) return false;
    this.#degrees = value;
    return true;
  }
}

// ---- The program around your classes. ----
class RoyalCoach extends AcCoach {
  constructor(name, seats, berths, degrees, lamps) {
    super(name, seats, berths, degrees);
    this.lamps = lamps;
  }
  describe() {
    return [...super.describe(), `lamps:${this.lamps}`];
  }
  change(key, value) {
    if (key !== "lamps") return super.change(key, value);
    if (value < 1 || value > 9) return false;
    this.lamps = value;
    return true;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const kinds = { coach: Coach, sleeper: SleeperCoach, ac: AcCoach, royal: RoyalCoach };
const train = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [word, name, ...rest] = row.trim().split(" ");
  if (kinds[word]) train.set(name, new kinds[word](name, ...rest.map(Number)));
  else if (word === "change") out.push(train.get(name).change(rest[0], Number(rest[1])) ? "yes" : "no");
  else if (word === "card") out.push(train.get(name).card());
  else {
    const got = train.get(name).describe();
    out.push(got.join(" "));
    got.length = 0;
  }
}
console.log(out.join("\n"));
