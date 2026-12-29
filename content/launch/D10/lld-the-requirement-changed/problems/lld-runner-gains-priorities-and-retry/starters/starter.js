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
  constructor(times, wait) {
    super(); // TODO: new
  }

  waitAfter(attempt) {
    return -1;
  }
}

class DoublingRetry extends RetryPlan {
  constructor(times, first) {
    super(); // new
  }

  waitAfter(attempt) {
    return -1;
  }
}

// Today: jobs run in the order they came, and each has one attempt.
class Runner {
  constructor() {
    this.queue = [];
    this.states = new Map();
  }

  submit(id, job, priority, plan) {
    if (this.states.has(id)) return false;
    this.states.set(id, "ready");
    this.queue.push({ id, job }); // new: priority and plan are not used yet
    return true;
  }

  tick() {
    if (this.queue.length === 0) return "";
    const { id, job } = this.queue.shift();
    this.states.set(id, job.run(1) ? "done" : "failed");
    return id;
  }

  state(id) {
    return this.states.get(id) ?? "unknown";
  }

  ready() {
    return this.queue.map((entry) => entry.id);
  }

  // new
  pause(id) {
    return false;
  }

  resume(id) {
    return false;
  }

  pauseAll() {
    return false;
  }

  resumeAll() {
    return false;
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
