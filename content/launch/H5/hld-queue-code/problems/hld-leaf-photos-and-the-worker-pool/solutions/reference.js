class LeafDesk {
  constructor(step, per, low, high, rest) {
    Object.assign(this, { step, per, low, high, rest, size: low, grown: 0, number: 0 });
    this.waiting = new Map(); // name -> { name, urgency, arrival, number }
    this.held = new Map(); // the same, for photos with a worker
  }

  add(now, name, urgency) {
    this.number += 1;
    this.waiting.set(name, { name, urgency, arrival: now, number: this.number });
  }

  done(now, name) {
    this.held.delete(name);
  }

  crash(now, name) {
    this.size -= 1;
    this.waiting.set(name, this.held.get(name));
    this.held.delete(name);
  }

  tick(now) {
    const want = Math.min(this.high, Math.max(this.low, Math.ceil(this.waiting.size / this.per)));
    if (want > this.size) {
      this.size = want;
      this.grown = now;
    }

    // The score stands still during a tick, so one sort gives the order for all idle workers.
    const score = (p) => p.urgency + Math.floor((now - p.arrival) / this.step);
    const line = [...this.waiting.values()].sort((a, b) => score(b) - score(a) || a.number - b.number);
    const given = line.slice(0, Math.max(0, this.size - this.held.size));
    for (const photo of given) {
      this.waiting.delete(photo.name);
      this.held.set(photo.name, photo);
    }

    if (this.size > want && now - this.grown >= this.rest) this.size = Math.max(want, this.held.size);
    return { size: this.size, names: given.map((p) => p.name) };
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const desk = new LeafDesk(...lines[1].split(" ").map(Number));
  const held = [];
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, time, x, urgency] = line.split(" ");
    const now = Number(time);
    if (kind === "add") {
      desk.add(now, x, Number(urgency));
    } else if (kind === "tick") {
      const { size, names } = desk.tick(now);
      held.push(...names);
      out.push(`${size} ${names.join(" ") || "-"}`);
    } else if (Number(x) <= held.length) {
      const [name] = held.splice(Number(x) - 1, 1);
      if (kind === "done") desk.done(now, name);
      else desk.crash(now, name);
    }
  }
  console.log(out.join("\n"));
}

main();
