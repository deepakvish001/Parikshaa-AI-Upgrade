class Part {
  name() {
    throw new Error("write name in your class");
  }
  kind() {
    throw new Error("write kind in your class");
  }
  watts() {
    throw new Error("write watts in your class");
  }
  refusal(computer) {
    throw new Error("write refusal in your class");
  }
}

class Computer {
  #socket;
  #slots;
  #supply;
  #parts = [];
  constructor(socket, slots, supply) {
    this.#socket = socket;
    this.#slots = slots;
    this.#supply = supply;
  }
  socket() {
    return this.#socket;
  }
  slots() {
    return this.#slots;
  }
  add(part) {
    if (this.names().includes(part.name())) return "twice";
    const problem = part.refusal(this);
    if (problem) return problem;
    if (this.powerNeed() + part.watts() > this.#supply) return "power";
    this.#parts.push(part);
    return "ok";
  }
  remove(name) {
    const i = this.names().indexOf(name);
    if (i < 0) return false;
    this.#parts.splice(i, 1);
    return true;
  }
  countOf(kind) {
    return this.#parts.filter((p) => p.kind() === kind).length;
  }
  powerNeed() {
    return this.#parts.reduce((sum, p) => sum + p.watts(), 0);
  }
  names() {
    return this.#parts.map((p) => p.name());
  }
}

class Processor extends Part {
  #name;
  #watts;
  #socket;
  constructor(name, watts, socket) {
    super();
    this.#name = name;
    this.#watts = watts;
    this.#socket = socket;
  }
  name() {
    return this.#name;
  }
  kind() {
    return "processor";
  }
  watts() {
    return this.#watts;
  }
  refusal(computer) {
    if (computer.socket() !== this.#socket) return "socket";
    return computer.countOf("processor") >= 1 ? "full" : "";
  }
}

class Memory extends Part {
  #name;
  #watts;
  constructor(name, watts) {
    super();
    this.#name = name;
    this.#watts = watts;
  }
  name() {
    return this.#name;
  }
  kind() {
    return "memory";
  }
  watts() {
    return this.#watts;
  }
  refusal(computer) {
    return computer.countOf("memory") >= computer.slots() ? "full" : "";
  }
}

// ---- The program around your classes. ----
class Fan extends Part {
  #name;
  constructor(name, watts) {
    super();
    this.#name = name;
    this.now = watts;
  }
  name() {
    return this.#name;
  }
  kind() {
    return "fan";
  }
  watts() {
    return this.now;
  }
  refusal(computer) {
    return computer.countOf("processor") > 0 ? "" : "cold";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const pcs = new Map();
const fans = new Map();
for (const row of rows.slice(1)) {
  const [name, c, a, x, y] = row.trim().split(" ");
  const pc = pcs.get(c);
  if (name === "pc") {
    pcs.set(c, new Computer(a, Number(x), Number(y)));
    fans.set(c, new Map());
  } else if (name === "cpu") out.push(pc.add(new Processor(a, Number(x), y)));
  else if (name === "ram") out.push(pc.add(new Memory(a, Number(x))));
  else if (name === "fan") {
    const fan = new Fan(a, Number(x));
    const word = pc.add(fan);
    if (word === "ok") fans.get(c).set(a, fan);
    out.push(word);
  } else if (name === "speed") {
    if (fans.get(c).has(a)) fans.get(c).get(a).now = Number(x);
  } else if (name === "remove") out.push(pc.remove(a) ? "yes" : "no");
  else if (name === "need") out.push(pc.powerNeed());
  else if (name === "count") out.push(pc.countOf(a));
  else out.push(pc.names().join(" ") || "-");
}
console.log(out.join("\n"));
