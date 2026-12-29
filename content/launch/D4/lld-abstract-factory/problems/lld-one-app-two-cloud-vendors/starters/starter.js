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

class NimbusCloud extends Cloud {
  constructor(app) {
    super(); // TODO: also write the classes that the clouds make
  }

  makeStore(purpose) {
    return null;
  }

  makeQueue(purpose) {
    return null;
  }

  makeMail(purpose) {
    return null;
  }
}

class StratusCloud extends Cloud {
  constructor(app) {
    super();
  }

  makeStore(purpose) {
    return null;
  }

  makeQueue(purpose) {
    return null;
  }

  makeMail(purpose) {
    return null;
  }
}

class OrderApp {
  constructor(cloud, area) {}
  place(buyer, size) {
    return "";
  }

  work() {
    return "";
  }

  names() {
    return [];
  }

  used() {
    return 0;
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
