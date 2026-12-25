const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

function watched(account, log) {
  return new Proxy(account, {
    get(target, name, receiver) {
      log.push(`get ${name}`);
      const value = Reflect.get(target, name, receiver);
      return typeof value === "function" ? value.bind(target) : value;
    },
    set(target, name, value, receiver) {
      const ok = Reflect.set(target, name, value, receiver);
      log.push(`set ${name} ${value} ${ok ? "ok" : "no"}`);
      return ok;
    },
    deleteProperty(target, name) {
      const ok = Reflect.deleteProperty(target, name);
      log.push(`del ${name} ${ok ? "ok" : "no"}`);
      return ok;
    },
    has(target, name) {
      const found = Reflect.has(target, name);
      log.push(`has ${name} ${found ? "yes" : "no"}`);
      return found;
    },
  });
}

const ident = Number(next());
const account = {
  balance: 0,
  visits: 0,
  deposit(x) {
    this.balance += x;
    this.visits += 1;
    return this.balance;
  },
};
account.balance = Number(next());
account.visits = Number(next());
Object.defineProperty(account, "balance", { configurable: false });
Object.defineProperty(account, "visits", { configurable: false });
Object.defineProperty(account, "id", { value: ident, writable: false, enumerable: true, configurable: false });
const log = [];
const view = watched(account, log);
const q = Number(next());
const out = [];
for (let i = 0; i < q; i++) {
  const op = next();
  const arg = next();
  let result;
  if (op === "get") {
    const value = view[arg];
    result = value === undefined ? "-" : String(value);
  } else if (op === "set") {
    result = Reflect.set(view, arg, Number(next())) ? "ok" : "no";
  } else if (op === "del") {
    result = Reflect.deleteProperty(view, arg) ? "ok" : "no";
  } else if (op === "has") {
    result = arg in view ? "yes" : "no";
  } else {
    result = String(view.deposit(Number(arg)));
  }
  out.push(`${result} | ${log.splice(0).join("; ")}`);
}
out.push(Object.keys(account).filter((k) => k !== "deposit").map((k) => `${k}=${account[k]}`).join(" "));
console.log(out.join("\n"));
