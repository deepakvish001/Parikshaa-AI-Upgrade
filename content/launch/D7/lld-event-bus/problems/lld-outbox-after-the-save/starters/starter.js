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
  constructor(sender) {} // TODO
  begin() {
    return false;
  }

  set(key, value) {
    return false;
  }

  note(text) {
    return false;
  }

  save() {
    return false;
  }

  cancel() {
    return false;
  }

  get(key) {
    return 0;
  }

  deliver() {
    return 0;
  }

  waiting() {
    return [];
  }
}

class Inbox {
  constructor(listener) {}
  receive(id, text) {
    return false;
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
