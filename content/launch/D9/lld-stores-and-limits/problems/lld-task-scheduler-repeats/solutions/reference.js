class Job {
  run(now) {
    throw new Error("write run in your class");
  }
}

class Task {
  #priority;
  #due;
  #every;
  #job;
  #order;
  #wentWell = false;
  #finished = false;
  waitsFor = new Set();
  constructor(name, priority, start, every, job, order) {
    this.name = name;
    this.#priority = priority;
    this.#due = start;
    this.#every = every;
    this.#job = job;
    this.#order = order;
  }
  canRun(now) {
    return !this.#finished && this.#due <= now && [...this.waitsFor].every((t) => t.#wentWell);
  }
  compare(other) {
    return other.#priority - this.#priority || this.#due - other.#due || this.#order - other.#order;
  }
  run(now) {
    if (this.#job.run(now)) this.#wentWell = true;
    if (this.#every === 0) this.#finished = true;
    else this.#due = now + this.#every;
  }
  reaches(goal) {
    const seen = new Set([this]);
    // a Set also visits what is added while it is walked
    for (const task of seen) for (const t of task.waitsFor) seen.add(t);
    return seen.has(goal);
  }
}

class Scheduler {
  #tasks = new Map();
  #added = 0;
  add(name, priority, start, every, job) {
    if (this.#tasks.has(name)) return false;
    this.#tasks.set(name, new Task(name, priority, start, every, job, this.#added++));
    return true;
  }
  runAfter(name, other) {
    const task = this.#tasks.get(name);
    const first = this.#tasks.get(other);
    if (!task || !first || first.reaches(task)) return false;
    task.waitsFor.add(first);
    return true;
  }
  cancel(name) {
    const gone = this.#tasks.get(name);
    for (const task of this.#tasks.values()) task.waitsFor.delete(gone);
    return this.#tasks.delete(name);
  }
  runDue(now) {
    const ran = [];
    while (true) {
      const ready = [...this.#tasks.values()].filter((t) => t.canRun(now));
      if (ready.length === 0) return ran;
      const best = ready.reduce((a, b) => (b.compare(a) < 0 ? b : a));
      best.run(now);
      ran.push(best.name);
    }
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
