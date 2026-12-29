class Job {
  run(attempt) {
    throw new Error("write run in your class");
  }
}

class RetryPlan {
  waitAfter(attempt) {
    throw new Error("write waitAfter in your class");
  }
}

class FixedRetry extends RetryPlan {
  #times;
  #wait;
  constructor(times, wait) {
    super();
    this.#times = times;
    this.#wait = wait;
  }
  waitAfter(attempt) {
    return attempt <= this.#times ? this.#wait : -1;
  }
}

class DoublingRetry extends RetryPlan {
  #times;
  #first;
  constructor(times, first) {
    super();
    this.#times = times;
    this.#first = first;
  }
  waitAfter(attempt) {
    return attempt <= this.#times ? this.#first * 2 ** (attempt - 1) : -1;
  }
}

class Task {
  #job;
  #plan;
  #readyAt;
  #attempts = 0;
  #paused = false;
  #end = null; // "done" or "failed"
  constructor(id, job, priority, plan, readyAt) {
    this.id = id;
    this.priority = priority;
    this.#job = job;
    this.#plan = plan;
    this.#readyAt = readyAt;
  }
  canRun(clock) {
    return this.#end === null && !this.#paused && this.#readyAt <= clock;
  }
  run(clock) {
    this.#attempts += 1;
    if (this.#job.run(this.#attempts)) {
      this.#end = "done";
      return;
    }
    const wait = this.#plan.waitAfter(this.#attempts);
    if (wait < 0) this.#end = "failed";
    else this.#readyAt = clock + 1 + wait;
  }
  state(clock) {
    if (this.#end !== null) return this.#end;
    if (this.#paused) return "paused";
    return this.canRun(clock) ? "ready" : "waiting";
  }
  setPaused(value) {
    if (this.#end !== null || this.#paused === value) return false;
    this.#paused = value;
    return true;
  }
}

class Runner {
  #clock = 0;
  #stopped = false;
  #tasks = new Map(); // id -> Task, in the order of submitting
  submit(id, job, priority, plan) {
    if (this.#tasks.has(id)) return false;
    this.#tasks.set(id, new Task(id, job, priority, plan, this.#clock + 1));
    return true;
  }
  #line(clock) {
    const able = [...this.#tasks.values()].filter((task) => task.canRun(clock));
    return able.sort((a, b) => b.priority - a.priority);
  }
  tick() {
    this.#clock += 1;
    const [task] = this.#stopped ? [] : this.#line(this.#clock);
    if (task === undefined) return "";
    task.run(this.#clock);
    return task.id;
  }
  state(id) {
    return this.#tasks.has(id) ? this.#tasks.get(id).state(this.#clock + 1) : "unknown";
  }
  ready() {
    return this.#line(this.#clock + 1).map((task) => task.id);
  }
  pause(id) {
    return this.#tasks.has(id) && this.#tasks.get(id).setPaused(true);
  }
  resume(id) {
    return this.#tasks.has(id) && this.#tasks.get(id).setPaused(false);
  }
  #setStopped(value) {
    const changed = this.#stopped !== value;
    this.#stopped = value;
    return changed;
  }
  pauseAll() {
    return this.#setStopped(true);
  }
  resumeAll() {
    return this.#setStopped(false);
  }
}

// ---- The program around your classes. ----
class ZigzagRetry extends RetryPlan {
  constructor(last) {
    super();
    this.last = last;
  }
  waitAfter(attempt) {
    if (attempt >= this.last) return -1;
    return attempt % 2 === 1 ? 1 : 3;
  }
}

let log = [];

class Flaky extends Job {
  constructor(fails) {
    super();
    this.fails = fails;
  }
  run(attempt) {
    log.push(attempt);
    return attempt > this.fails;
  }
}

class Chain extends Job {
  constructor(submitNext) {
    super();
    this.submitNext = submitNext;
  }
  run(attempt) {
    log.push(attempt);
    this.submitNext();
    return true;
  }
}

const kinds = { fixed: FixedRetry, doubling: DoublingRetry, zigzag: ZigzagRetry };
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const plans = new Map();
let runner = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "runner") runner = new Runner();
  else if (name === "plan") plans.set(a[0], new kinds[a[1]](...a.slice(2).map(Number)));
  else if (name === "tick") {
    log = [];
    const id = runner.tick();
    out.push([id || "-", ...log].join(" "));
  } else if (name === "state") out.push(runner.state(a[0]));
  else if (name === "ready") out.push(runner.ready().join(" ") || "-");
  else {
    let done = false;
    if (name === "job" || name === "chain") {
      const [id, priority, plan] = [a[0], Number(a[1]), plans.get(a[2])];
      const mine = runner;
      const job = name === "job" ? new Flaky(Number(a[3])) : new Chain(() => mine.submit(a[3], new Flaky(0), priority, plan));
      done = runner.submit(id, job, priority, plan);
    } else if (name === "pause") done = runner.pause(a[0]);
    else if (name === "resume") done = runner.resume(a[0]);
    else done = name === "pauseall" ? runner.pauseAll() : runner.resumeAll();
    out.push(done ? "yes" : "no");
  }
}
console.log(out.join("\n"));
