/** The shop did not take the request; nothing was done. */
class ShopDown extends Error {}

class Once {
  constructor(work, keep) {
    Object.assign(this, { work, keep });
    this.kept = new Map();
  }

  handle(now, sender, key, body) {
    const { item, count } = JSON.parse(body);
    const name = JSON.stringify([sender, key]);
    const old = this.kept.get(name);
    if (old && now - old.since < this.keep) return old.item === item && old.count === count ? old.answer : "key used";
    try {
      const answer = this.work(sender, body);
      this.kept.set(name, { since: now, item, count, answer });
      return answer;
    } catch (e) {
      if (e instanceof ShopDown) return "try again";
      throw e;
    }
  }
}

// ---- The program around your class. ----
class Shop {
  constructor() {
    this.stock = new Map();
    this.open = true;
    this.made = 0;
  }

  add(item, count) {
    this.stock.set(item, (this.stock.get(item) ?? 0) + count);
  }

  work(sender, body) {
    if (!this.open) throw new ShopDown();
    const { item, count } = JSON.parse(body);
    if ((this.stock.get(item) ?? 0) < count) return "sold out";
    this.add(item, -count);
    this.made += 1;
    return `order ${this.made}`;
  }
}

function main() {
  const [, keep, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const shop = new Shop();
  const once = new Once((sender, body) => shop.work(sender, body), Number(keep));
  const out = [];
  for (const line of lines) {
    const [kind, ...w] = line.split(" ");
    if (kind === "stock") shop.add(w[0], Number(w[1]));
    else if (kind === "ask") out.push(once.handle(Number(w[0]), w[1], w[2], w[3]));
    else shop.open = kind === "up";
  }
  console.log([...out, `orders ${shop.made}`].join("\n"));
}

main();
