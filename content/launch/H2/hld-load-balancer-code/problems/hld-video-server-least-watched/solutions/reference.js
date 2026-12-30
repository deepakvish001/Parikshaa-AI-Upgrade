class LeastBusy {
  constructor(names, limit) {
    Object.assign(this, { names, limit });
    this.count = names.map(() => 0);
    this.running = []; // { end, server }, the last to end first
  }

  start(now, minutes) {
    while (this.running.length > 0 && this.running.at(-1).end <= now) this.count[this.running.pop().server] -= 1;
    const fewest = Math.min(...this.count);
    if (fewest === this.limit) return null;
    const server = this.count.indexOf(fewest);
    this.count[server] += 1;
    this.note({ end: now + minutes, server });
    return this.names[server];
  }

  /** Puts a lesson at its place, found by halving. The list is short enough to be moved up for it. */
  note(lesson) {
    let [low, high] = [0, this.running.length];
    while (low < high) {
      const middle = (low + high) >> 1;
      if (this.running[middle].end > lesson.end) low = middle + 1;
      else high = middle;
    }
    this.running.splice(low, 0, lesson);
  }
}

// ---- The program around your class. ----
function main() {
  const [, first, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [limit, ...names] = first.split(" ");
  const balancer = new LeastBusy(names, Number(limit));
  const out = lines.map((line) => {
    const [now, minutes] = line.split(" ").map(Number);
    return balancer.start(now, minutes) ?? "full";
  });
  console.log(out.join("\n"));
}

main();
