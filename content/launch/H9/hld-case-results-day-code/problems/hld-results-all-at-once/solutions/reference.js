class Site {
  constructor(opening) {
    this.opening = opening;
    this.results = new Map(); // roll -> its messages
    this.held = new Set();
    this.whole = 0; // all messages from 1 to this one are here
    this.waiting = [];
    this.sureUntil = 0;
  }

  put(no, roll, text, start) {
    if (this.held.has(no)) return;
    this.held.add(no);
    if (!this.results.has(roll)) this.results.set(roll, []);
    this.results.get(roll).push({ no, text, start });
    while (this.held.has(this.whole + 1)) this.whole += 1;
    this.usePromises();
  }

  promise(last, until) {
    this.waiting.push({ last, until });
    this.usePromises();
  }

  /** A promise counts once no message up to its number is missing; the others keep waiting. */
  usePromises() {
    for (const { last, until } of this.waiting) if (last <= this.whole) this.sureUntil = Math.max(this.sureUntil, until);
    this.waiting = this.waiting.filter(({ last }) => last > this.whole);
  }

  ask(now, roll) {
    if (now < this.opening) return "wait";
    if (now >= this.sureUntil) return "origin";
    let best = null;
    for (const m of this.results.get(roll) ?? []) {
      if (m.start > now) continue;
      if (best === null || m.start > best.start || (m.start === best.start && m.no > best.no)) best = m;
    }
    return best === null ? "unknown" : best.text;
  }
}

// ---- The program around your class: the office and the way to the sites. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [count, opening] = lines[1].split(" ").map(Number);
  const sites = Array.from({ length: count }, () => new Site(opening));
  const written = [];
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...rest] = line.split(" ");
    if (kind === "write") {
      written.push({ roll: Number(rest[0]), text: rest[1], start: Number(rest[2]) });
      continue;
    }
    const [a, b, c] = rest.map(Number);
    if (kind === "bring") {
      const { roll, text, start } = written[b - 1];
      sites[a - 1].put(b, roll, text, start);
    } else if (kind === "promise") {
      sites[a - 1].promise(b, c);
    } else {
      out.push(sites[b - 1].ask(a, c));
    }
  }
  console.log(out.join("\n"));
}

main();
