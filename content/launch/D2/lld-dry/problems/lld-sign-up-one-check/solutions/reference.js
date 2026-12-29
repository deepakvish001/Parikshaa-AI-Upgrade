class Rule {
  refuse(name) {
    throw new Error("write refuse in your class");
  }
}

class Club {
  #members = [];
  #rules = [];
  addRule(rule) {
    this.#rules.push(rule);
  }
  player(name, age) {
    return this.#join(name, age < 12 ? "young" : "");
  }
  coach(name, years) {
    return this.#join(name, years < 2 ? "fresh" : "");
  }
  guest(name, days) {
    return this.#join(name, days > 7 ? "long" : "");
  }
  members() {
    return [...this.#members];
  }
  #join(name, own) {
    const word = this.#refusal(name) || own;
    if (word) return word;
    this.#members.push(name);
    return "ok";
  }
  #refusal(name) {
    if (name.length < 3) return "short";
    if (this.#members.includes(name)) return "taken";
    for (const rule of this.#rules) {
      const word = rule.refuse(name);
      if (word) return word;
    }
    return "";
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
