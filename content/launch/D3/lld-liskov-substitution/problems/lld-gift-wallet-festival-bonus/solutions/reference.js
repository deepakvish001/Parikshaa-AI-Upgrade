class Wallet {
  balance() {
    throw new Error("write balance in your class");
  }
  pay(amount) {
    throw new Error("write pay in your class");
  }
}

class Rechargeable extends Wallet {
  recharge(amount) {
    throw new Error("write recharge in your class");
  }
}

class Purse {
  #amount;
  constructor(amount) {
    this.#amount = amount;
  }
  amount() {
    return this.#amount;
  }
  take(wanted) {
    if (wanted > this.#amount) return false;
    this.#amount -= wanted;
    return true;
  }
  add(more) {
    this.#amount += more;
  }
}

class RechargeWallet extends Rechargeable {
  #purse;
  constructor(balance) {
    super();
    this.#purse = new Purse(balance);
  }
  balance() {
    return this.#purse.amount();
  }
  pay(amount) {
    return this.#purse.take(amount);
  }
  recharge(amount) {
    this.#purse.add(amount);
  }
}

class GiftWallet extends Wallet {
  #purse;
  constructor(balance) {
    super();
    this.#purse = new Purse(balance);
  }
  balance() {
    return this.#purse.amount();
  }
  pay(amount) {
    return this.#purse.take(amount);
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const wallets = new Map();
for (const row of rows.slice(1)) {
  const [what, a, b] = row.trim().split(" ");
  if (what === "open") wallets.set(a, new RechargeWallet(Number(b)));
  else if (what === "gift") wallets.set(a, new GiftWallet(Number(b)));
  else if (what === "pay") out.push(wallets.get(a).pay(Number(b)) ? "paid" : "refused");
  else if (what === "balance") out.push(wallets.get(a).balance());
  else {
    const open = [...wallets].filter(([, w]) => w instanceof Rechargeable);
    if (what === "list") out.push(open.map(([name]) => name).join(" ") || "-");
    else
      for (const [, w] of open) {
        try {
          w.recharge(Number(a));
        } catch (e) {
          out.push("broken");
        }
      }
  }
}
console.log(out.join("\n"));
