class Tickets {
  constructor(feeds, size, late) {
    Object.assign(this, { size, late });
    this.top = new Map(); // open feed -> its largest time, -Infinity when it has sent nothing
    for (let feed = 0; feed < feeds; feed++) this.top.set(feed, -Infinity);
    this.windows = new Map(); // start -> Map of route -> count
  }

  /** Every window that ends at this time or before is final. With no open feed the smallest is Infinity. */
  mark() {
    return Math.min(...this.top.values()) - this.late;
  }

  add(feed, route, time) {
    const start = time - (time % this.size);
    if (start + this.size <= this.mark()) return false;
    if (!this.windows.has(start)) this.windows.set(start, new Map());
    const counts = this.windows.get(start);
    counts.set(route, (counts.get(route) ?? 0) + 1);
    this.top.set(feed, Math.max(this.top.get(feed), time));
    return true;
  }

  close(feed) {
    this.top.delete(feed);
  }

  /** A list of { start, route, count }. */
  final() {
    const mark = this.mark();
    const starts = [...this.windows.keys()].filter((start) => start + this.size <= mark).sort((a, b) => a - b);
    return starts.flatMap((start) => {
      const counts = [...this.windows.get(start)].sort(([a], [b]) => a - b);
      this.windows.delete(start);
      return counts.map(([route, count]) => ({ start, route, count }));
    });
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const tickets = new Tickets(...lines[1].split(" ").map(Number));
  const out = [];
  lines.slice(2).forEach((line, at) => {
    const i = at + 1;
    const [kind, ...w] = line.split(" ");
    const [feed, route, time] = w.map(Number);
    if (kind === "close") tickets.close(feed);
    else if (!tickets.add(feed, route, time)) out.push(`${i} late`);
    for (const { start, route, count } of tickets.final()) out.push(`${i} final ${start} ${route} ${count}`);
  });
  console.log(out.join("\n"));
}

main();
