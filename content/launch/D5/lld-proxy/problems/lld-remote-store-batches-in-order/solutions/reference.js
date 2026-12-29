class Op {
  constructor(kind, key, value) {
    this.kind = kind;
    this.key = key;
    this.value = value;
  }
}

class Remote {
  send(ops) {
    throw new Error("write send in your class");
  }
}

class Later {
  ready() {
    throw new Error("write ready in your class");
  }
  value() {
    throw new Error("write value in your class");
  }
}

class Store {
  put(key, value) {
    throw new Error("write put in your class");
  }
  get(key) {
    throw new Error("write get in your class");
  }
  flush() {
    throw new Error("write flush in your class");
  }
  waiting() {
    throw new Error("write waiting in your class");
  }
}

class WaitingReply extends Later {
  #store;
  #reply = null;
  constructor(store) {
    super();
    this.#store = store;
  }
  fill(reply) {
    this.#reply = reply;
  }
  ready() {
    return this.#reply !== null;
  }
  value() {
    if (this.#reply === null) this.#store.flush();
    return this.#reply;
  }
}

class BatchedStore extends Store {
  #remote;
  #maxBatch;
  #ops = [];
  #replies = []; // for each op: who waits for its reply, or null
  #shared = new Map();
  constructor(remote, maxBatch) {
    super();
    this.#remote = remote;
    this.#maxBatch = maxBatch;
  }
  put(key, value) {
    this.#shared.delete(key);
    this.#add(new Op("put", key, value), null);
  }
  get(key) {
    if (this.#shared.has(key)) return this.#shared.get(key);
    const reply = new WaitingReply(this);
    this.#shared.set(key, reply);
    this.#add(new Op("get", key, ""), reply);
    return reply;
  }
  #add(op, reply) {
    this.#ops.push(op);
    this.#replies.push(reply);
    if (this.#ops.length === this.#maxBatch) this.flush();
  }
  flush() {
    if (this.#ops.length === 0) return;
    const ops = this.#ops;
    const replies = this.#replies;
    this.#ops = [];
    this.#replies = [];
    this.#shared.clear();
    this.#remote.send(ops).forEach((text, i) => replies[i]?.fill(text));
  }
  waiting() {
    return this.#ops.length;
  }
}

// ---- The program around your classes. ----
class FarStore extends Remote {
  data = new Map();
  trips = [];
  send(ops) {
    this.trips.push(ops);
    return ops.map((op) => {
      if (op.kind === "get") return this.data.get(op.key) ?? "none";
      this.data.set(op.key, op.value);
      return "ok";
    });
  }
}

const word = (ops) => ops.map((op) => (op.kind === "put" ? `put:${op.key}=${op.value}` : `get:${op.key}`)).join(",");
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const far = new FarStore();
const stores = new Map();
const laters = [];
for (const row of rows.slice(1)) {
  const [cmd, a, b, c] = row.trim().split(" ");
  if (cmd === "store") stores.set(a, new BatchedStore(far, Number(b)));
  else if (cmd === "put") stores.get(a).put(b, c);
  else if (cmd === "get") laters.push(stores.get(a).get(b));
  else if (cmd === "flush") stores.get(a).flush();
  else if (cmd === "waiting") out.push(stores.get(a).waiting());
  else if (cmd === "ready") out.push(laters[a - 1].ready() ? "yes" : "no");
  else if (cmd === "value") out.push(laters[a - 1].value());
  else {
    out.push(far.trips.map(word).join(" ") || "-");
    far.trips = [];
  }
}
console.log(out.join("\n"));
