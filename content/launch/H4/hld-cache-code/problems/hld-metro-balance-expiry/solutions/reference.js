/** Given: the card's own delay, from 0 to spread, always the same. */
function jitter(card, spread) {
  return [...card].reduce((sum, letter, i) => sum + (i + 1) * letter.charCodeAt(0), 0) % (spread + 1);
}

class BalanceCache {
  constructor(life, spread) {
    Object.assign(this, { life, spread, kept: new Map() });
  }

  put(now, card, balance) {
    this.kept.set(card, { card, balance, end: now + this.life + jitter(card, this.spread) });
  }

  get(now, card) {
    const own = this.kept.get(card);
    return own && now < own.end ? own.balance : null;
  }

  sweep(now) {
    const dead = [...this.kept.values()].filter(({ end }) => end <= now);
    dead.sort((a, b) => a.end - b.end || (a.card < b.card ? -1 : 1));
    for (const { card } of dead) this.kept.delete(card);
    return dead.map(({ card }) => card);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const cache = new BalanceCache(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, card, balance] = line.split(" ");
    if (kind === "put") cache.put(Number(now), card, Number(balance));
    else if (kind === "get") out.push(`${card} ${cache.get(Number(now), card) ?? "miss"}`);
    else out.push(`swept ${cache.sweep(Number(now)).join(" ") || "nothing"}`);
  }
  console.log(out.join("\n"));
}

main();
