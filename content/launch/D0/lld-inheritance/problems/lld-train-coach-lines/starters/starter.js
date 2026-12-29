class Coach {
  constructor(name, seats) {} // TODO
  describe() {
    return [];
  }

  card() {
    return "";
  }

  change(key, value) {
    return false;
  }
}

class SleeperCoach extends Coach {
  constructor(name, seats, berths) {
    super(name, seats);
  }

  describe() {
    return [];
  }

  change(key, value) {
    return false;
  }
}

class AcCoach extends SleeperCoach {
  constructor(name, seats, berths, degrees) {
    super(name, seats, berths);
  }

  describe() {
    return [];
  }

  change(key, value) {
    return false;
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
