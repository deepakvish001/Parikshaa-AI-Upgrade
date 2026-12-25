const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Student {
  static levy = 0;
  #paid = 0;
  constructor(name, tuition) {
    this.name = name;
    this.tuition = tuition;
  }
  fee() {
    return this.tuition + Student.levy;
  }
  card() {
    return this.name;
  }
  pay(x) {
    this.#paid += x;
  }
  due() {
    return this.fee() - this.#paid;
  }
}

class Hosteller extends Student {
  meals = 0;
  constructor(name, tuition, room) {
    super(name, tuition);
    this.room = room;
    this.start = tuition + Student.levy;
  }
  eat(k) {
    this.meals += k;
  }
  fee() {
    return this.start + 40 * this.meals;
  }
  card() {
    return super.card() + " room " + this.room;
  }
}

let p = 0;
const next = () => data[p++];
const n = Number(next());
const q = Number(next());
const people = [];
for (let i = 0; i < n; i++) {
  const kind = next();
  const name = next();
  const tuition = Number(next());
  people.push(kind === "day" ? new Student(name, tuition) : new Hosteller(name, tuition, Number(next())));
}
const out = [];
for (let t = 0; t < q; t++) {
  const cmd = next();
  if (cmd === "levy") {
    Student.levy += Number(next());
    continue;
  }
  const s = people[Number(next()) - 1];
  if (cmd === "eat") s.eat(Number(next()));
  else if (cmd === "pay") s.pay(Number(next()));
  else out.push(s.card() + " | " + s.due());
}
out.push(String(people.reduce((a, s) => a + s.due(), 0)));
console.log(out.join("\n"));
