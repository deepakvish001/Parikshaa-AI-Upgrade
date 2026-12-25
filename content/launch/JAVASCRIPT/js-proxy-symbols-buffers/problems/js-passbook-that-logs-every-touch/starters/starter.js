const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];

function watched(account, log) {
  // TODO: return a view of account that writes every action into log
  return account;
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
