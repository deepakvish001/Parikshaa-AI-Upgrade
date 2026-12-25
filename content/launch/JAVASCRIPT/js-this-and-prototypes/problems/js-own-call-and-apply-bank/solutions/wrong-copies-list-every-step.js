function runOn(fn, account, args) {
  const key = Symbol("borrowed");
  account[key] = fn;
  try {
    return account[key](...args);
  } finally {
    delete account[key];
  }
}

Function.prototype.myCall = function (account, ...args) {
  return runOn(this, account, args);
};

Function.prototype.myApply = function (account, list) {
  let args = [];
  for (const x of list || []) args = [...args, x];
  return runOn(this, account, args);
};

const data = require("fs").readFileSync(0, "utf8").split(/\s+/);
let pos = 0;
const next = () => data[pos++];
const n = Number(next());
const q = Number(next());
const accounts = [];
for (let i = 0; i < n; i++) {
  const account = { balance: Number(next()) };
  const f = Number(next());
  if (f) account.fn = f;
  accounts.push(account);
}

function sum(xs) {
  let s = 0;
  for (const x of xs) s += x;
  return s;
}
const jobs = {
  add(...xs) {
    this.balance += sum(xs);
    return this.balance;
  },
  take(...xs) {
    const s = sum(xs);
    if (s > this.balance) throw new RangeError("low");
    this.balance -= s;
    return this.balance;
  },
  count(...xs) {
    return xs.length;
  },
};
const add = jobs.add;
const take = jobs.take;
const count = jobs.count;
const byName = { add, take, count };

const saved = [Function.prototype.call, Function.prototype.apply, Function.prototype.bind, Reflect.apply];
delete Function.prototype.call;
delete Function.prototype.apply;
delete Function.prototype.bind;
Reflect.apply = undefined;

const out = [];
for (let i = 0; i < q; i++) {
  const way = next();
  const fn = byName[next()];
  const account = accounts[Number(next()) - 1];
  const k = Number(next());
  const xs = [];
  for (let j = 0; j < k; j++) xs.push(Number(next()));
  let result;
  try {
    if (way === "call") result = fn.myCall(account, ...xs);
    else result = fn.myApply(account, k ? xs : null);
  } catch (e) {
    if (!(e instanceof RangeError) || e.message !== "low") throw e;
    result = "low";
  }
  const file = account.fn === undefined ? "-" : account.fn;
  out.push(result + " " + account.balance + " " + file + " " + Reflect.ownKeys(account).length);
}
[Function.prototype.call, Function.prototype.apply, Function.prototype.bind, Reflect.apply] = saved;
console.log(out.join("\n"));
