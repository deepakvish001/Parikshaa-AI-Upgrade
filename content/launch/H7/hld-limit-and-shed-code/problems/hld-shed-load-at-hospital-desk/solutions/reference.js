class Desk {
  constructor(size, patience) {
    Object.assign(this, { size, patience });
    this.lines = [[], [], [], [], []]; // one for each level, the most important first
  }

  /** In each line the oldest is in front, so the search stops at the first that still waits. */
  clear(now) {
    for (const line of this.lines) while (line.length > 0 && now - line[0].since > this.patience) line.shift();
  }

  add(now, name, level) {
    this.clear(now);
    this.lines[level - 1].push({ since: now, name });
    const held = this.lines.reduce((sum, line) => sum + line.length, 0);
    if (held <= this.size) return null;
    const last = [...this.lines].reverse().find((line) => line.length > 0);
    return last.pop().name;
  }

  take(now) {
    this.clear(now);
    const first = this.lines.find((line) => line.length > 0);
    return first ? first.shift().name : null;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const desk = new Desk(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, name, level] = line.split(" ");
    if (kind === "add") {
      const dropped = desk.add(Number(now), name, Number(level));
      out.push(dropped == null ? "kept all" : `dropped ${dropped}`);
    } else {
      const next = desk.take(Number(now));
      out.push(next == null ? "idle" : `doing ${next}`);
    }
  }
  console.log(out.join("\n"));
}

main();
