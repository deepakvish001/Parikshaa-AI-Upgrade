class Limit {
  constructor(limit, window) {
    Object.assign(this, { limit, window, counts: new Map() });
  }

  /** The window's number and the 2 counts of the shop, as they are at `now`. */
  look(shop, now) {
    const number = Math.floor(now / this.window);
    const seen = this.counts.get(shop);
    if (seen === undefined || number > seen.number + 1) return { number, prev: 0, cur: 0 };
    return number === seen.number ? seen : { number, prev: seen.cur, cur: 0 };
  }

  left(shop, now) {
    const { prev, cur } = this.look(shop, now);
    const weight = this.window - (now % this.window);
    const room = (this.limit - cur) * this.window - prev * weight;
    return Math.max(0, Math.floor(room / this.window));
  }

  ask(shop, now) {
    if (this.left(shop, now) === 0) return false;
    const { number, prev, cur } = this.look(shop, now);
    this.counts.set(shop, { number, prev, cur: cur + 1 });
    return true;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const limit = new Limit(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, shop] = line.split(" ");
    if (kind === "ask") out.push(`${shop} ${limit.ask(shop, Number(now)) ? "served" : "refused"}`);
    else out.push(`${shop} left ${limit.left(shop, Number(now))}`);
  }
  console.log(out.join("\n"));
}

main();
