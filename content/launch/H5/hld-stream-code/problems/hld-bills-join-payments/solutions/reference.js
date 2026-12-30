class Matcher {
  constructor(before, after, late) {
    Object.assign(this, { before, after, late, mark: -Infinity });
    this.kept = new Map(); // "kind phone" -> its events in order of arrival
    this.leaving = []; // all events, the one to be forgotten first in front
  }

  /** The names of the partners, or null for a refused event. */
  add(kind, time, phone, name) {
    if (time < this.mark) return null;
    this.mark = Math.max(this.mark, time - this.late);
    this.forget();
    const [other, back, ahead] = kind === "bill" ? ["pay", this.before, this.after] : ["bill", this.after, this.before];
    const partners = (this.kept.get(`${other} ${phone}`) ?? [])
      .filter((e) => time - back <= e.time && e.time <= time + ahead)
      .sort((a, b) => a.time - b.time);

    const event = { time, name, place: `${kind} ${phone}`, usefulUntil: time + ahead };
    if (!this.kept.has(event.place)) this.kept.set(event.place, []);
    this.kept.get(event.place).push(event);
    // JavaScript has no heap; for 3000 events a list kept in order does.
    const at = this.leaving.findIndex((e) => e.usefulUntil > event.usefulUntil);
    this.leaving.splice(at < 0 ? this.leaving.length : at, 0, event);
    return partners.map((e) => e.name);
  }

  forget() {
    while (this.leaving.length > 0 && this.leaving[0].usefulUntil < this.mark) {
      const event = this.leaving.shift();
      const rest = this.kept.get(event.place).filter((e) => e !== event);
      if (rest.length > 0) this.kept.set(event.place, rest);
      else this.kept.delete(event.place);
    }
  }

  held() {
    return this.leaving.length;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const matcher = new Matcher(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, time, phone, name] = line.split(" ");
    const partners = matcher.add(kind, Number(time), phone, name);
    out.push(partners === null ? `${name} late` : `${name} pairs ${partners.join(" ") || "-"} held ${matcher.held()}`);
  }
  console.log(out.join("\n"));
}

main();
