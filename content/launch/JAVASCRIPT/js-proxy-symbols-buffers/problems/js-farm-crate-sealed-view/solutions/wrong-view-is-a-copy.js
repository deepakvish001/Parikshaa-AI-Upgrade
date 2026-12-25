"use strict";
class Crate {
  #kg;
  constructor(name, kg) {
    this.name = name;
    this.#kg = kg;
  }
  get kg() {
    return this.#kg;
  }
  add(x) {
    this.#kg = Math.max(0, this.#kg + x);
    return this.#kg;
  }
  get [Symbol.toStringTag]() {
    return "Crate";
  }
  [Symbol.toPrimitive](hint) {
    if (hint === "number") return this.#kg;
    if (hint === "string") return this.name;
    return `${this.name}:${this.#kg}`;
  }
}

class Heavy {
  static [Symbol.hasInstance](x) {
    return x instanceof Crate && x.kg >= 100;
  }
}

function seal(x) {
  return new Proxy(new Crate(x.name, x.kg), {
    get(target, key) {
      if (key === "add") return () => "SEALED";
      const value = Reflect.get(target, key);
      return typeof value === "function" ? value.bind(target) : value;
    },
    set() {
      return false;
    },
  });
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const handles = [];
const out = [];
const yes = (b) => (b ? "YES" : "NO");
for (let i = 1; i <= q; i++) {
  const [op, a, b] = lines[i].trim().split(" ");
  if (op === "NEW") {
    handles.push(new Crate(a, Number(b)));
    continue;
  }
  const h = handles[Number(a) - 1];
  const g = () => handles[Number(b) - 1];
  if (op === "VIEW") handles.push(seal(h));
  else if (op === "ADD") out.push(String(h.add(Number(b))));
  else if (op === "KG") out.push(String(h.kg));
  else if (op === "NUM") out.push(String(h * 1));
  else if (op === "TEXT") out.push(`${h}`);
  else if (op === "PLUS") out.push(String(h + g()));
  else if (op === "BIGGER") out.push(yes(h > g()));
  else if (op === "KIND") out.push(`${Object.prototype.toString.call(h)} ${yes(h instanceof Crate)} ${yes(h instanceof Heavy)}`);
  else if (op === "MARK") {
    try {
      h.label = b;
      out.push("OK");
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      out.push("SEALED");
    }
  } else out.push(h.label === undefined ? "-" : h.label);
}
if (out.length) console.log(out.join("\n"));
