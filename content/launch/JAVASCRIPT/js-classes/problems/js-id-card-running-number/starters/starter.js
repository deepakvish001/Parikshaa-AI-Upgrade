const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Write the class IdCard here.
class IdCard {
  constructor(name) {}
  cancel() { return false; }
  static find(id) { return null; }
}

let p = 0;
const next = () => data[p++];
const q = Number(next());
const cards = [];
const out = [];
for (let t = 0; t < q; t++) {
  const cmd = next();
  if (cmd === "make") {
    const card = new IdCard(next());
    cards[card.id] = card;
    out.push(String(card.id));
  } else if (cmd === "cancel") {
    out.push(cards[Number(next())].cancel() ? "ok" : "no");
  } else if (cmd === "find") {
    const card = IdCard.find(Number(next()));
    out.push(card === null ? "none" : card.name);
  } else out.push(IdCard.made + " " + IdCard.active);
}
console.log(out.join("\n"));
