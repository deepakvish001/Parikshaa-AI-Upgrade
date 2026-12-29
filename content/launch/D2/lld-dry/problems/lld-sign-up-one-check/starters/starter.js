class Rule {
  refuse(name) {
    throw new Error("write refuse in your class");
  }
}

class Club {
  #members = [];
  addRule(rule) {} // TODO: one rule for all three desks
  player(name, age) {
    if (name.length < 3) return "short";
    if (this.#members.includes(name)) return "taken";
    if (age < 12) return "young";
    this.#members.push(name);
    return "ok";
  }

  coach(name, years) {
    if (name.length < 3) return "short";
    if (this.#members.includes(name)) return "taken";
    if (years < 2) return "fresh";
    this.#members.push(name);
    return "ok";
  }

  guest(name, days) {
    if (name.length < 3) return "short";
    if (this.#members.includes(name)) return "taken";
    if (days > 7) return "long";
    this.#members.push(name);
    return "ok";
  }

  members() {
    return [...this.#members];
  }
}

// ---- The program around your classes. ----
class Blocked extends Rule {
  constructor(name) {
    super();
    this.name = name;
  }

  refuse(name) {
    return name === this.name ? "blocked" : "";
  }
}

class NoDigits extends Rule {
  refuse(name) {
    return /[0-9]/.test(name) ? "digits" : "";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let club = new Club();
for (const row of rows.slice(1)) {
  const [what, name, number] = row.trim().split(" ");
  if (what === "new") club = new Club();
  else if (what === "block") club.addRule(new Blocked(name));
  else if (what === "nodigits") club.addRule(new NoDigits());
  else if (what === "members") out.push(club.members().join(" ") || "-");
  else if (what === "player") out.push(club.player(name, Number(number)));
  else if (what === "coach") out.push(club.coach(name, Number(number)));
  else out.push(club.guest(name, Number(number)));
}

console.log(out.join("\n"));
