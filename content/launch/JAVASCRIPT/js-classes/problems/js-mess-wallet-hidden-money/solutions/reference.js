const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class MessWallet {
  #money = 0;
  add(x) {
    if (x <= 0) return false;
    this.#money += x;
    return true;
  }
  pay(x) {
    if (x <= 0 || x > this.#money) return false;
    this.#money -= x;
    return true;
  }
  give(other, x) {
    if (!this.pay(x)) return false;
    other.#money += x;
    return true;
  }
  left() {
    return this.#money;
  }
}

let p = 0;
const next = () => data[p++];
const n = Number(next());
const q = Number(next());
const wallets = [];
for (let i = 0; i < n; i++) wallets.push(new MessWallet());
const out = [];
for (let t = 0; t < q; t++) {
  const cmd = next();
  const w = wallets[Number(next()) - 1];
  if (cmd === "add") out.push(w.add(Number(next())) ? "ok" : "no");
  else if (cmd === "pay") out.push(w.pay(Number(next())) ? "ok" : "no");
  else if (cmd === "give") {
    const other = wallets[Number(next()) - 1];
    out.push(w.give(other, Number(next())) ? "ok" : "no");
  } else if (cmd === "scribble") {
    const v = Number(next());
    for (const key of ["money", "_money", "balance", "_balance", "#money"]) w[key] = v;
  } else out.push(w.left() + " " + Object.keys(new MessWallet()).length);
}
out.push(wallets.map((w) => w.left()).join(" "));
console.log(out.join("\n"));
