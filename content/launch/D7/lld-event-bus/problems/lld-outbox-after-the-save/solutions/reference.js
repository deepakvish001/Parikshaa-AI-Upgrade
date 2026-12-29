class Sender {
  send(id, text) {
    throw new Error("write send in your class");
  }
}

class Listener {
  on(text) {
    throw new Error("write on in your class");
  }
}

class Store {
  #sender;
  #values = new Map();
  #outbox = [];
  #lastId = 0;
  #change = null;
  constructor(sender) {
    this.#sender = sender;
  }
  begin() {
    if (this.#change) return false;
    this.#change = { values: new Map(), texts: [] };
    return true;
  }
  set(key, value) {
    if (!this.#change) return false;
    this.#change.values.set(key, value);
    return true;
  }
  note(text) {
    if (!this.#change) return false;
    this.#change.texts.push(text);
    return true;
  }
  save() {
    if (!this.#change) return false;
    for (const [key, value] of this.#change.values) this.#values.set(key, value);
    for (const text of this.#change.texts) {
      this.#lastId += 1;
      this.#outbox.push({ id: this.#lastId, text });
    }
    this.#change = null;
    return true;
  }
  cancel() {
    if (!this.#change) return false;
    this.#change = null;
    return true;
  }
  get(key) {
    return this.#values.get(key) ?? 0;
  }
  deliver() {
    let left = 0;
    while (this.#outbox.length > 0 && this.#sender.send(this.#outbox[0].id, this.#outbox[0].text)) {
      this.#outbox.shift();
      left += 1;
    }
    return left;
  }
  waiting() {
    return this.#outbox.map((event) => event.id);
  }
}

class Inbox {
  #listener;
  #seen = new Set();
  constructor(listener) {
    this.#listener = listener;
  }
  receive(id, text) {
    if (this.#seen.has(id)) return false;
    this.#seen.add(id);
    this.#listener.on(text);
    return true;
  }
}

// ---- The program around your classes. ----
const out = [];

class Printer extends Listener {
  on(text) {
    out.push("got " + text);
  }
}

class Line extends Sender {
  constructor(inbox) {
    super();
    this.inbox = inbox;
    this.kind = "up";
    this.left = 0;
  }
  send(id, text) {
    out.push(`try ${id} ${text}`);
    const good = this.kind === "up" || this.left > 0;
    this.left -= 1;
    if (good || this.kind === "lost") this.inbox.receive(id, text);
    return good;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const inboxes = [new Inbox(new Printer()), new Inbox(new Printer())];
const lines = inboxes.map((inbox) => new Line(inbox));
const stores = lines.map((line) => new Store(line));
let s = 0;
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  const store = stores[s];
  if (name === "use") s = Number(a) - 1;
  else if (name === "line") {
    lines[s].kind = a;
    lines[s].left = Number(b);
  } else if (name === "get") out.push(store.get(a));
  else if (name === "deliver") out.push(store.deliver());
  else if (name === "waiting") out.push(store.waiting().join(" ") || "-");
  else if (name === "direct") out.push(inboxes[s].receive(Number(a), b) ? "new" : "seen");
  else if (name === "set") out.push(store.set(a, Number(b)) ? "ok" : "no");
  else out.push(store[name](a) ? "ok" : "no");
}
console.log(out.join("\n"));
