class Suggestions {
  constructor(k, keep, period, spellings) {
    Object.assign(this, { k, keep, period });
    this.phraseOf = new Map();
    this.prefixes = new Map(); // phrase -> the beginnings of its spellings
    for (const [phrase, all] of spellings) {
      const starts = new Set();
      for (const s of all) {
        this.phraseOf.set(s, phrase);
        for (let i = 1; i <= s.length; i++) starts.add(s.slice(0, i));
      }
      this.prefixes.set(phrase, starts);
    }
    this.counts = new Map(); // phrase -> its count and the period in which it was right
    this.blocked = new Set();
    this.lists = new Map();
  }

  /** The count as it is today: halved once for each period since it was written down. */
  countAt(phrase, today) {
    const { count, since } = this.counts.get(phrase) ?? { count: 0, since: today };
    return count >> Math.min(31, today - since);
  }

  searched(now, spelling) {
    const today = Math.floor(now / this.period);
    const phrase = this.phraseOf.get(spelling);
    this.counts.set(phrase, { count: this.countAt(phrase, today) + 1, since: today });
  }

  block(phrase) {
    this.blocked.add(phrase);
  }

  unblock(phrase) {
    this.blocked.delete(phrase);
  }

  build(now) {
    const today = Math.floor(now / this.period);
    const ranked = [...this.counts.keys()]
      .map((phrase) => ({ phrase, count: this.countAt(phrase, today) }))
      .filter(({ phrase, count }) => count > 0 && !this.blocked.has(phrase))
      .sort((a, b) => b.count - a.count || (a.phrase < b.phrase ? -1 : 1));
    this.lists = new Map();
    for (const { phrase } of ranked) {
      for (const prefix of this.prefixes.get(phrase)) {
        if (!this.lists.has(prefix)) this.lists.set(prefix, []);
        const best = this.lists.get(prefix);
        if (best.length < this.keep) best.push(phrase);
      }
    }
  }

  suggest(prefix) {
    const ready = this.lists.get(prefix) ?? [];
    return ready.filter((phrase) => !this.blocked.has(phrase)).slice(0, this.k);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [k, keep, period, m] = lines[1].split(" ").map(Number);
  const spellings = new Map();
  for (const line of lines.slice(2, 2 + m)) {
    const words = line.split(" ");
    spellings.set(words[0], words);
  }
  const app = new Suggestions(k, keep, period, spellings);
  const out = [];
  for (const line of lines.slice(2 + m)) {
    const [kind, a, b] = line.split(" ");
    if (kind === "search") app.searched(Number(a), b);
    else if (kind === "block") app.block(a);
    else if (kind === "unblock") app.unblock(a);
    else if (kind === "build") app.build(Number(a));
    else out.push(app.suggest(a).join(" ") || "none");
  }
  console.log(out.join("\n"));
}

main();
