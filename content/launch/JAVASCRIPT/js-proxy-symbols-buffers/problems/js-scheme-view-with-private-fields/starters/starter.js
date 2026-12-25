const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

function counterView(scheme) {
  // TODO: return a view of scheme that hides names starting with _
  return scheme;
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
