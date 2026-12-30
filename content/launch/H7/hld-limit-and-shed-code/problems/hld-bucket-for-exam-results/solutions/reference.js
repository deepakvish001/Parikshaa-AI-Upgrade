class Buckets {
  /** Levels are counted in parts: `unit` parts make one token, and a second adds `gain` parts. */
  constructor(size, tokens, seconds) {
    this.gain = tokens;
    this.unit = seconds;
    this.full = size * seconds;
    this.buckets = new Map();
  }

  ask(user, now, cost) {
    const { level: before, last } = this.buckets.get(user) ?? { level: this.full, last: now };
    const level = Math.min(this.full, before + (now - last) * this.gain);
    const price = cost * this.unit;
    const served = level >= price;
    this.buckets.set(user, { level: served ? level - price : level, last: now });
    return served ? 0 : Math.floor((price - level + this.gain - 1) / this.gain);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const buckets = new Buckets(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [, now, user, cost] = line.split(" ");
    const wait = buckets.ask(user, Number(now), Number(cost));
    out.push(`${user} ${wait === 0 ? "served" : `wait ${wait}`}`);
  }
  console.log(out.join("\n"));
}

main();
