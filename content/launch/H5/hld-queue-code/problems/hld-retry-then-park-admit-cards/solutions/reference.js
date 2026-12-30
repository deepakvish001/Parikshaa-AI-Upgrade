class Retrier {
  constructor(first, cap, tries) {
    Object.assign(this, { first, cap, tries });
    this.waiting = []; // { ready, name }, the earliest ready time first
    this.failed = new Map();
    this.dead = [];
  }

  /** JavaScript has no heap; for 2000 cards a list kept in order does. A tie goes behind its equals. */
  join(name, ready) {
    const at = this.waiting.findIndex((card) => card.ready > ready);
    this.waiting.splice(at < 0 ? this.waiting.length : at, 0, { ready, name });
  }

  add(now, name) {
    this.failed.set(name, 0);
    this.join(name, now);
  }

  take(now) {
    if (this.waiting.length === 0 || this.waiting[0].ready > now) return null;
    return this.waiting.shift().name;
  }

  result(now, name, what) {
    if (what === "ok") {
      this.failed.delete(name);
      return;
    }
    const k = this.failed.get(name) + 1;
    this.failed.set(name, k);
    if (what === "wrong" || k === this.tries) this.dead.push(name);
    else this.join(name, now + Math.min(this.cap, this.first * 2 ** (k - 1)));
  }

  parked() {
    return [...this.dead];
  }

  again(now) {
    for (const name of this.dead) this.add(now, name);
    this.dead = [];
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const retrier = new Retrier(...lines[1].split(" ").map(Number));
  const taken = [];
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, time, card] = line.split(" ");
    const now = Number(time);
    if (kind === "add") {
      retrier.add(now, card);
    } else if (kind === "take") {
      const name = retrier.take(now);
      if (name) taken.push(name);
      out.push(`try ${name || "-"}`);
    } else if (kind === "parked") {
      out.push(`parked ${retrier.parked().join(" ") || "-"}`);
    } else if (kind === "again") {
      retrier.again(now);
    } else if (taken.length > 0) {
      retrier.result(now, taken.shift(), kind);
    }
  }
  console.log(out.join("\n"));
}

main();
