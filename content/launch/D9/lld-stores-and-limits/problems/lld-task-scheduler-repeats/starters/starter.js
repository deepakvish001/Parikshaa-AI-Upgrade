class Job {
  run(now) {
    throw new Error("write run in your class");
  }
}

class Scheduler {
  add(name, priority, start, every, job) {
    return false; // TODO
  }

  runAfter(name, other) {
    return false;
  }

  cancel(name) {
    return false;
  }

  runDue(now) {
    return [];
  }
}

// ---- The program around your class. ----
class NotingJob extends Job {
  constructor(name, kind, scheduler, log) {
    super();
    Object.assign(this, { name, kind, scheduler, log, count: 0 });
  }

  run(now) {
    if (!this.log.has(this.name)) this.log.set(this.name, []);
    this.log.get(this.name).push(now);
    this.count++;
    if (this.kind === "adds") {
      const extra = `${this.name}-x`;
      this.scheduler.add(extra, 5, now, 0, new NotingJob(extra, "ok", this.scheduler, this.log));
    }

    return this.kind !== "bad" && (this.kind !== "second" || this.count > 1);
  }
}

const word = (ok) => (ok ? "yes" : "no");
const out = [];
let scheduler = new Scheduler();
let log = new Map();
for (const row of require("fs").readFileSync(0, "utf8").trim().split("\n").slice(1)) {
  const [name, a, b, c, d, kind] = row.trim().split(" ");
  if (name === "new") {
    scheduler = new Scheduler();
    log = new Map();
  } else if (name === "add") {
    const job = new NotingJob(a, kind, scheduler, log);
    out.push(word(scheduler.add(a, Number(b), Number(c), Number(d), job)));
  } else if (name === "after") out.push(word(scheduler.runAfter(a, b)));
  else if (name === "cancel") out.push(word(scheduler.cancel(a)));
  else if (name === "run") out.push(scheduler.runDue(Number(a)).join(" ") || "-");
  else out.push((log.get(a) ?? ["-"]).join(" "));
}

console.log(out.join("\n"));
