/** Given: the card's own delay, from 0 to spread, always the same. */
function jitter(card, spread) {
  return [...card].reduce((sum, letter, i) => sum + (i + 1) * letter.charCodeAt(0), 0) % (spread + 1);
}

class BalanceCache {
  constructor(life, spread) {
    // TODO: the settings, and what you keep for each card
  }

  put(now, card, balance) {
  }

  get(now, card) {
    return null;
  }

  sweep(now) {
    return [];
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
