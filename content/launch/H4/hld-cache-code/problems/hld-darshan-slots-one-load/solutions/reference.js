class SlotDesk {
  constructor(start, keep) {
    Object.assign(this, { start, keep });
    this.waiting = new Map(); // load: its day and its callers
    this.open = new Map(); // day: the load that new callers may join
    this.kept = new Map(); // day: the slots and the second they end
  }

  ask(now, caller, day) {
    const known = this.kept.get(day);
    if (known && now < known.end) return known.slots;
    if (!this.open.has(day)) {
      const load = this.start(day);
      this.open.set(day, load);
      this.waiting.set(load, { day, callers: [] });
    }
    this.waiting.get(this.open.get(day)).callers.push(caller);
    return null;
  }

  loaded(now, load, slots) {
    const { day, callers } = this.waiting.get(load);
    this.waiting.delete(load);
    if (this.open.get(day) === load) {
      this.open.delete(day);
      if (slots !== null) this.kept.set(day, { slots, end: now + this.keep });
    }
    return callers;
  }

  booked(now, day) {
    this.open.delete(day);
    this.kept.delete(day);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const out = [];
  const replied = [null]; // replied[n]: has load n a reply?
  const start = (day) => {
    out.push(`load ${replied.length} ${day}`);
    return replied.push(false) - 1;
  };
  const desk = new SlotDesk(start, Number(lines[1]));
  for (const line of lines.slice(2)) {
    const [kind, time, ...rest] = line.split(" ");
    const now = Number(time);
    if (kind === "ask") {
      const [caller, day] = rest;
      out.push(`${caller} ${desk.ask(now, caller, day) ?? "waits"}`);
    } else if (kind === "booked") {
      desk.booked(now, rest[0]);
    } else {
      const load = Number(rest[0]);
      if (replied[load] !== false) continue;
      replied[load] = true;
      const slots = kind === "answer" ? Number(rest[1]) : null;
      for (const caller of desk.loaded(now, load, slots)) out.push(`${caller} ${slots ?? "sorry"}`);
    }
  }
  console.log(out.join("\n"));
}

main();
