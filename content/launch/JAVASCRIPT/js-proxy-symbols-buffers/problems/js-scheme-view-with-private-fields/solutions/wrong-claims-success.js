const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

const hidden = (name) => typeof name === "string" && name.startsWith("_");

function counterView(scheme) {
  return new Proxy(scheme, {
    get(target, name, receiver) {
      return hidden(name) ? undefined : Reflect.get(target, name, receiver);
    },
    set(target, name, value, receiver) {
      if (hidden(name)) return false;
      Reflect.set(target, name, value, receiver);
      return true;
    },
    has(target, name) {
      return !hidden(name) && Reflect.has(target, name);
    },
    deleteProperty(target, name) {
      return hidden(name) ? false : Reflect.deleteProperty(target, name);
    },
    ownKeys(target) {
      return Reflect.ownKeys(target).filter((name) => !hidden(name));
    },
  });
}

const principal = Number(next());
const rate = Number(next());
const scheme = {
  principal,
  rate,
  _pin: Number(next()),
  get interest() {
    return Math.floor((this.principal * this.rate) / 100);
  },
  set deposit(amount) {
    this.principal = this.principal + amount;
  },
};
const b = Number(next());
const q = Number(next());
const view = counterView(scheme);
const targets = [view];
for (let i = 0; i < b; i++) targets.push(Object.create(view));
const out = [];
for (let i = 0; i < q; i++) {
  const op = next();
  const target = targets[Number(next())];
  if (op === "keys") {
    out.push(Reflect.ownKeys(target).join(" ") || "-");
    continue;
  }
  const name = next();
  if (op === "read") {
    const value = target[name];
    out.push(value === undefined ? "-" : String(value));
  } else if (op === "write") {
    out.push(Reflect.set(target, name, Number(next())) ? "ok" : "no");
  } else if (op === "has") {
    out.push(name in target ? "yes" : "no");
  } else {
    out.push(Reflect.deleteProperty(target, name) ? "ok" : "no");
  }
}
console.log(out.join("\n"));
