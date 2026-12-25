const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class IdCard {
  static made = 0;
  static active = 0;
  static #live = new Map();
  constructor(name) {
    this.name = name;
    this.id = 501 + IdCard.active;
    IdCard.made++;
    IdCard.active++;
    IdCard.#live.set(this.id, this);
  }
  cancel() {
    if (!IdCard.#live.delete(this.id)) return false;
    IdCard.active--;
    return true;
  }
  static find(id) {
    return IdCard.#live.get(id) ?? null;
  }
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
