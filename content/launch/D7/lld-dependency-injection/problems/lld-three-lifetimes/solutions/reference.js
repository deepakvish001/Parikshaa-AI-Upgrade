// A part has describe() and close(). A maker is a function: maker(request) returns a new part.
class Request {
  #rules;
  #singles;
  #own = new Map();
  #open = true;
  constructor(rules, singles) {
    this.#rules = rules;
    this.#singles = singles;
  }
  get(name) {
    if (!this.#open) return null;
    const { lifetime, maker } = this.#rules.get(name);
    if (lifetime === "fresh") return maker(this);
    const kept = lifetime === "single" ? this.#singles : this.#own;
    if (!kept.has(name)) {
      const part = maker(this);
      kept.set(name, part);
    }
    return kept.get(name);
  }
  close() {
    this.#open = false;
    for (const part of [...this.#own.values()].reverse()) part.close();
    this.#own.clear();
  }
}

class Container {
  #rules = new Map();
  #singles = new Map();
  put(name, lifetime, maker) {
    this.#rules.set(name, { lifetime, maker });
  }
  openRequest() {
    return new Request(this.#rules, this.#singles);
  }
}

// ---- The program around your classes. ----
const out = [];
let made = 0;
const show = (part) => (part ? part.describe() : "nothing");

class Thing {
  constructor(name, needs) {
    this.name = `${name}#${++made}`;
    this.text = this.name + (needs.length ? `(${needs.map(show).join(",")})` : "");
  }
  describe() {
    return this.text;
  }
  close() {
    out.push(`close ${this.name}`);
  }
}

const makerOf = (name, needs) => (request) => new Thing(name, needs.map((x) => request.get(x)));
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
let box = new Container();
let requests = new Map();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "new") {
    box = new Container();
    requests = new Map();
  } else if (name === "put") box.put(a[0], a[1], makerOf(a[0], a.slice(3)));
  else if (name === "open") requests.set(a[0], box.openRequest());
  else if (name === "get") out.push(show(requests.get(a[0]).get(a[1])));
  else {
    requests.get(a[0]).close();
    out.push("done");
  }
}
console.log(out.join("\n"));
