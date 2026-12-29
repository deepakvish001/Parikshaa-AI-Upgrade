// JavaScript has no interfaces. These are the promises that a class keeps:
// Store: name(), keep(size), used()      Queue: name(), push(text), pop()
// Mail: name(), send(to)
class Cloud {
  makeStore(purpose) {
    throw new Error("write makeStore in your class");
  }
  makeQueue(purpose) {
    throw new Error("write makeQueue in your class");
  }
  makeMail(purpose) {
    throw new Error("write makeMail in your class");
  }
}

class Names {
  #separator;
  #longest;
  #given = new Set();
  constructor(separator, longest) {
    this.#separator = separator;
    this.#longest = longest;
  }
  give(base) {
    let name = base.slice(0, this.#longest);
    for (let number = 2; this.#given.has(name); number++) {
      const ending = `${this.#separator}${number}`;
      name = base.slice(0, this.#longest - ending.length) + ending;
    }
    this.#given.add(name);
    return name;
  }
}

class NamedStore {
  #name;
  #used = 0;
  #fits;
  constructor(name, fits) {
    this.#name = name;
    this.#fits = fits;
  }
  name() {
    return this.#name;
  }
  used() {
    return this.#used;
  }
  keep(size) {
    if (!this.#fits(size, this.#used)) return false;
    this.#used += size;
    return true;
  }
}

class OldestFirst {
  #name;
  #texts = [];
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  push(text) {
    this.#texts.push(text);
  }
  pop() {
    return this.#texts.shift() ?? "";
  }
}

class NewestFirst {
  #name;
  #texts = [];
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  push(text) {
    this.#texts.push(text);
  }
  pop() {
    return this.#texts.pop() ?? "";
  }
}

class NimbusMail {
  #name;
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  send(to) {
    return `${this.#name}>${to}`;
  }
}

class StratusMail {
  #name;
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  send(to) {
    return `${to}@${this.#name}`;
  }
}

class NimbusCloud extends Cloud {
  #app;
  #names = new Names("-", 16);
  constructor(app) {
    super();
    this.#app = app;
  }
  #name(purpose) {
    return this.#names.give(`${this.#app}-${purpose}`.replaceAll("_", "-"));
  }
  makeStore(purpose) {
    return new NamedStore(this.#name(purpose), (size) => size <= 100);
  }
  makeQueue(purpose) {
    return new OldestFirst(this.#name(purpose));
  }
  makeMail(purpose) {
    return new NimbusMail(this.#name(purpose));
  }
}

class StratusCloud extends Cloud {
  #app;
  #names = new Names("_", 14);
  constructor(app) {
    super();
    this.#app = app;
  }
  #name(purpose) {
    return this.#names.give(`${purpose}_${this.#app}`.replaceAll("-", "_"));
  }
  makeStore(purpose) {
    return new NamedStore(this.#name(purpose), (size, used) => used + size <= 300);
  }
  makeQueue(purpose) {
    return new NewestFirst(this.#name(purpose));
  }
  makeMail(purpose) {
    return new StratusMail(this.#name(purpose));
  }
}

class OrderApp {
  #store;
  #queue;
  #mail;
  constructor(cloud, area) {
    this.#store = cloud.makeStore(`${area}-files`);
    this.#queue = cloud.makeQueue(`${area}-jobs`);
    this.#mail = cloud.makeMail(`${area}-mail`);
  }
  place(buyer, size) {
    if (!this.#store.keep(size)) return "refused";
    this.#queue.push(buyer);
    return "ok";
  }
  work() {
    const buyer = this.#queue.pop();
    return buyer === "" ? "idle" : this.#mail.send(buyer);
  }
  names() {
    return [this.#store.name(), this.#queue.name(), this.#mail.name()];
  }
  used() {
    return this.#store.used();
  }
}

// ---- The program around your classes. ----
class OwnThing {
  constructor(name) {
    this.called = name;
    this.sum = 0;
    this.texts = [];
  }
  name() {
    return this.called;
  }
  keep(size) {
    this.sum += size;
    return true;
  }
  used() {
    return this.sum;
  }
  push(text) {
    this.texts.push(text);
  }
  pop() {
    return this.texts.shift() ?? "";
  }
  send(to) {
    return `mail:${to}`;
  }
}

class OwnCloud extends Cloud {
  made = 0;
  makeStore(purpose) {
    return new OwnThing(`${++this.made}:${purpose}`);
  }
  makeQueue(purpose) {
    return this.makeStore(purpose);
  }
  makeMail(purpose) {
    return this.makeStore(purpose);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const vendors = { nimbus: NimbusCloud, stratus: StratusCloud, own: OwnCloud };
const apps = [];
let cloud = null;
let app = null;
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "cloud") cloud = new vendors[a](b);
  else if (name === "app") apps.push((app = new OrderApp(cloud, a)));
  else if (name === "use") app = apps[Number(a) - 1];
  else if (name === "place") out.push(app.place(a, Number(b)));
  else if (name === "work") out.push(app.work());
  else if (name === "names") out.push(app.names().join(" "));
  else out.push(app.used());
}
console.log(out.join("\n"));
