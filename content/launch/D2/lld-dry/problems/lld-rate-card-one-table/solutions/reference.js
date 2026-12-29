class RateCard {
  #fees = new Map([
    [500, 40],
    [1000, 70],
    [2000, 120],
  ]);
  setSlab(upto, fee) {
    this.#fees.set(upto, fee);
  }
  dropSlab(upto) {
    return this.#fees.delete(upto);
  }
  fee(weight) {
    const slab = this.#slabs().find(([upto]) => weight <= upto);
    return slab ? slab[1] : -1;
  }
  table() {
    const rows = [];
    let low = 1;
    const slabs = this.#slabs();
    slabs.forEach(([upto, fee], i) => {
      if (i + 1 < slabs.length && slabs[i + 1][1] === fee) return;
      rows.push(`${low}-${upto}:${fee}`);
      low = upto + 1;
    });
    return rows;
  }
  heaviest(money) {
    let best = 0;
    for (const [upto, fee] of this.#slabs()) if (fee <= money) best = upto;
    return best;
  }
  #slabs() {
    return [...this.#fees].sort((a, b) => a[0] - b[0]);
  }
}

// ---- The program around your classes. ----
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const cards = new Map([["main", new RateCard()]]);
let card = cards.get("main");
for (const line of lines.slice(1)) {
  const [what, first, second] = line.trim().split(" ");
  const [a, b] = [Number(first), Number(second)];
  if (what === "card") {
    if (!cards.has(first)) cards.set(first, new RateCard());
    card = cards.get(first);
  } else if (what === "set") card.setSlab(a, b);
  else if (what === "drop") out.push(card.dropSlab(a) ? "yes" : "no");
  else if (what === "fee") out.push(card.fee(a));
  else if (what === "heaviest") out.push(card.heaviest(a));
  else {
    const rows = card.table();
    out.push(rows.join(" ") || "-");
    rows.length = 0;
  }
}
console.log(out.join("\n"));
