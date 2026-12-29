class Part {
  label() {
    throw new Error("write label in your class");
  }
  rename(name) {
    throw new Error("write rename in your class");
  }
  links() {
    throw new Error("write links in your class");
  }
  link(part) {
    throw new Error("write link in your class");
  }
  blank() {
    throw new Error("write blank in your class");
  }
}

class Room extends Part {
  #name;
  #links = [];
  constructor(name) {
    super();
    this.#name = name;
  }
  label() {
    return this.#name;
  }
  rename(name) {
    this.#name = name;
  }
  links() {
    return [...this.#links];
  }
  link(part) {
    this.#links.push(part);
  }
  blank() {
    return new Room(this.#name);
  }
}

class Copier {
  #twins = new Map(); // old part -> its one copy, by the object itself
  copy(part) {
    const todo = []; // old parts whose links are not copied yet
    const twin = this.#twinOf(part, todo);
    while (todo.length > 0) {
      const old = todo.pop();
      for (const other of old.links()) this.#twins.get(old).link(this.#twinOf(other, todo));
    }
    return twin;
  }
  #twinOf(part, todo) {
    if (!this.#twins.has(part)) {
      this.#twins.set(part, part.blank());
      todo.push(part);
    }
    return this.#twins.get(part);
  }
}

// ---- The program around your classes. ----
class Lift extends Part {
  constructor(name, seats) {
    super();
    this.name = name;
    this.seats = seats;
    this.stop = null;
  }
  label() {
    return `${this.name}/${this.seats}`;
  }
  rename(name) {
    this.name = name;
  }
  links() {
    return this.stop ? [this.stop] : [];
  }
  link(part) {
    this.stop = part;
  }
  blank() {
    return new Lift(this.name, this.seats);
  }
}

function walk(start) {
  const order = [start];
  const place = new Map([[start, 1]]);
  const words = [];
  for (const part of order) {
    const to = part.links();
    for (const other of to) {
      if (!place.has(other)) {
        order.push(other);
        place.set(other, order.length);
      }
    }
    words.push(`${part.label()}:${to.map((x) => place.get(x)).join(",") || "-"}`);
    to.length = 0;
  }
  return words.join(" ");
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const copiers = [null, new Copier(), new Copier()];
const parts = [];
for (const row of rows.slice(1)) {
  const [command, a, b] = row.trim().split(" ");
  if (command === "room") parts.push(new Room(a));
  else if (command === "lift") parts.push(new Lift(a, Number(b)));
  else if (command === "copier") copiers[a] = new Copier();
  else {
    const one = parts[(command === "copy" ? b : a) - 1];
    const two = command === "link" || command === "same" ? parts[b - 1] : one;
    if (!one || !two) out.push("none");
    else if (command === "link") one.link(two);
    else if (command === "same") out.push(one === two ? "yes" : "no");
    else if (command === "rename") one.rename(b);
    else if (command === "walk") out.push(walk(one));
    else {
      const found = command === "copy" ? copiers[a].copy(one) : one.links()[b - 1];
      if (found) parts.push(found);
      else out.push("none");
    }
  }
}
console.log(out.join("\n"));
