class Thali {
  #sabzi;
  #rotis;
  #rice;
  #spice;
  #curd;
  #extras;
  constructor(sabzi, rotis, rice, spice, curd, extras) {
    this.#sabzi = sabzi;
    this.#rotis = rotis;
    this.#rice = rice;
    this.#spice = spice;
    this.#curd = curd;
    this.#extras = [...extras];
  }
  show() {
    const price =
      60 + 8 * this.#rotis + 20 * this.#extras.length + (this.#rice === "none" ? 0 : 30) + (this.#curd ? 15 : 0);
    const curd = this.#curd ? "yes" : "no";
    const extras = this.#extras.join(" ") || "-";
    return `${this.#sabzi} rotis ${this.#rotis} rice ${this.#rice} spice ${this.#spice} curd ${curd} extras ${extras} price ${price}`;
  }
}

class ThaliBuilder {
  #sabzi;
  #rotis; // undefined: not said
  #curd;
  #rice = "none";
  #spice = 2;
  #extras = [];
  constructor(sabzi) {
    this.#sabzi = sabzi;
  }
  rotis(count) {
    this.#rotis = count;
    return this;
  }
  rice(kind) {
    this.#rice = kind;
    return this;
  }
  spice(level) {
    this.#spice = level;
    return this;
  }
  curd(wanted) {
    this.#curd = wanted;
    return this;
  }
  extra(name) {
    this.#extras.push(name);
    return this;
  }
  build() {
    const rotis = this.#rotis ?? (this.#rice === "none" ? 4 : 2);
    const curd = this.#curd ?? this.#spice >= 4;
    return new Thali(this.#sabzi, rotis, this.#rice, this.#spice, curd, this.#extras);
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const tables = {};
for (const t of ["a", "b", "c"]) tables[t] = new ThaliBuilder("aloo");
for (const row of rows.slice(1)) {
  const [name, t, x] = row.trim().split(" ");
  const order = tables[t];
  if (name === "new") tables[t] = new ThaliBuilder(x);
  else if (name === "rotis") order.rotis(Number(x));
  else if (name === "rice") order.rice(x);
  else if (name === "spice") order.spice(Number(x));
  else if (name === "curd") order.curd(x === "yes");
  else if (name === "extra") order.extra(x);
  else if (name === "light") order.rotis(0).rice("jeera").extra("salad");
  else out.push(order.build().show());
}
console.log(out.join("\n"));
