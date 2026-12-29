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
  constructor(socket, slots, supply) {} // TODO
  socket() {
    return "";
  }

  slots() {
    return 0;
  }

  add(part) {
    return "";
  }

  remove(name) {
    return false;
  }

  countOf(kind) {
    return 0;
  }

  powerNeed() {
    return 0;
  }

  names() {
    return [];
  }
}

class Processor extends Part {
  constructor(name, watts, socket) {
    super();
  }

  name() {
    return "";
  }

  kind() {
    return "processor";
  }

  watts() {
    return 0;
  }

  refusal(computer) {
    return "";
  }
}

class Memory extends Part {
  constructor(name, watts) {
    super();
  }

  name() {
    return "";
  }

  kind() {
    return "memory";
  }

  watts() {
    return 0;
  }

  refusal(computer) {
    return "";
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
