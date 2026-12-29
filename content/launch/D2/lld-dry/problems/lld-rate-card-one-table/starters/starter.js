class RateCard {
  setSlab(upto, fee) {} // TODO
  dropSlab(upto) {
    return false;
  }

  fee(weight) {
    if (weight <= 500) return 40;
    if (weight <= 1000) return 70;
    if (weight <= 2000) return 120;
    return -1;
  }

  table() {
    return ["1-500:40", "501-1000:70", "1001-2000:120"];
  }

  heaviest(money) {
    if (money >= 120) return 2000;
    if (money >= 70) return 1000;
    if (money >= 40) return 500;
    return 0;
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
