class Route {
  next(page, form) {
    throw new Error("write next in your class");
  }
}

class Wizard {
  #route;
  #page;
  #form = new Map();
  #checkpoints = []; // oldest first
  constructor(route, first) {
    this.#route = route;
    this.#page = first;
  }
  page() {
    return this.#page;
  }
  fill(field, value) {
    if (this.#page === "end") return false;
    this.#form.set(field, value);
    return true;
  }
  form() {
    return [...this.#form.keys()].sort().map((f) => `${f}=${this.#form.get(f)}`);
  }
  forward() {
    if (this.#page === "end") return false;
    this.#page = this.#route.next(this.#page, this.#form);
    return true;
  }
  mark(name) {
    this.#checkpoints = this.#checkpoints.filter((c) => c.name !== name);
    this.#checkpoints.push({ name, page: this.#page, form: new Map(this.#form) });
  }
  goBack(name) {
    const i = this.marks().indexOf(name);
    if (i < 0) return false;
    const { page, form } = this.#checkpoints[i];
    this.#page = page;
    this.#form = new Map(form);
    this.#checkpoints.length = i + 1;
    return true;
  }
  marks() {
    return this.#checkpoints.map((c) => c.name);
  }
}

// ---- The program around your classes. ----
class Ways extends Route {
  rules = [];
  asked = 0;
  next(page, form) {
    this.asked++;
    for (const [at, field, value, target] of [...this.rules].reverse()) {
      if (at === page && (field === "any" || form.get(field) === value)) return target;
    }
    return "end";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const yes = (b) => (b ? "yes" : "no");
const out = [];
const ways = new Ways();
const wizards = [new Wizard(ways, "start"), new Wizard(ways, "start")];
let w = wizards[0];
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "way") ways.rules.push(a);
  else if (name === "use") w = wizards[a[0] - 1];
  else if (name === "fill") out.push(yes(w.fill(a[0], a[1])));
  else if (name === "forward") {
    const moved = yes(w.forward());
    out.push(`${moved} ${w.page()}`);
  }
  else if (name === "page") out.push(w.page());
  else if (name === "form") out.push(w.form().join(" ") || "-");
  else if (name === "mark") w.mark(a[0]);
  else if (name === "back") out.push(yes(w.goBack(a[0])));
  else if (name === "marks") out.push(w.marks().join(" ") || "-");
  else out.push(ways.asked);
}
console.log(out.join("\n"));
