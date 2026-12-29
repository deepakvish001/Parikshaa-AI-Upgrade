class Payments {
  pay(order, rupees) {
    throw new Error("write pay in your class");
  }
  collected() {
    throw new Error("write collected in your class");
  }
}

// The old class. Paise as 8 digits go in, a code comes out.
class OldGateway {
  constructor(balance) {
    this.paise = balance * 100;
    this.busy = 0;
    this.fault = false;
    this.done = new Set();
    this.calls = [];
  }
  doTxn(amount, order) {
    this.calls.push(`${amount}:${order}`);
    if (this.busy > 0) {
      this.busy--;
      return "91";
    }
    if (this.fault) {
      this.fault = false;
      return "05";
    }
    if (amount.length !== 8) return "30";
    if (this.done.has(order)) return "94";
    if (Number(amount) > this.paise) return "51";
    this.paise -= Number(amount);
    this.done.add(order);
    return "00";
  }
}

class GatewayPayments extends Payments {
  static #words = new Map([
    ["00", "paid"],
    ["51", "no-money"],
    ["94", "already-paid"],
    ["91", "try-later"],
  ]);
  #gateway;
  #collected = 0;
  constructor(gateway) {
    super();
    this.#gateway = gateway;
  }
  pay(order, rupees) {
    if (rupees < 1 || rupees > 99999) return "bad-amount";
    const amount = String(rupees * 100).padStart(8, "0");
    let code = "91";
    for (let call = 0; call < 3 && code === "91"; call++) code = this.#gateway.doTxn(amount, order);
    if (code === "00") this.#collected += rupees;
    return GatewayPayments.#words.get(code) ?? "failed";
  }
  collected() {
    return this.#collected;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const gateways = new Map();
const shops = new Map();
for (const row of rows.slice(1)) {
  const [name, shop, a, b] = row.trim().split(" ");
  if (name === "shop") {
    gateways.set(shop, new OldGateway(Number(a)));
    shops.set(shop, new GatewayPayments(gateways.get(shop)));
  } else if (name === "pay") out.push(shops.get(shop).pay(a, Number(b)));
  else if (name === "busy") gateways.get(shop).busy = Number(a);
  else if (name === "fault") gateways.get(shop).fault = true;
  else if (name === "collected") out.push(shops.get(shop).collected());
  else {
    out.push(gateways.get(shop).calls.join(" ") || "-");
    gateways.get(shop).calls = [];
  }
}
console.log(out.join("\n"));
