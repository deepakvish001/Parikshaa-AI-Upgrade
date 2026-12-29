class JobQueue {
  offer(job) {
    throw new Error("write offer in your class");
  }
  take() {
    throw new Error("write take in your class");
  }
  size() {
    throw new Error("write size in your class");
  }
}

class PlainQueue extends JobQueue {
  #jobs = [];
  offer(job) {
    this.#jobs.push(job);
    return true;
  }
  take() {
    return this.#jobs.length ? this.#jobs.shift() : "";
  }
  size() {
    return this.#jobs.length;
  }
}

class BoundedQueue extends JobQueue {
  #limit;
  #jobs = new PlainQueue();
  constructor(limit) {
    super();
    this.#limit = limit;
  }
  offer(job) {
    return this.size() < this.#limit && this.#jobs.offer(job);
  }
  take() {
    return this.#jobs.take();
  }
  size() {
    return this.#jobs.size();
  }
}

class NoRepeatQueue extends JobQueue {
  #waiting = new Set();
  #jobs = new PlainQueue();
  offer(job) {
    if (this.#waiting.has(job)) return false;
    this.#waiting.add(job);
    return this.#jobs.offer(job);
  }
  take() {
    const job = this.#jobs.take();
    this.#waiting.delete(job);
    return job;
  }
  size() {
    return this.#jobs.size();
  }
}

class QueueCheck {
  firstBroken(queue, jobs) {
    const accepted = [];
    for (const job of jobs) {
      if (queue.offer(job)) accepted.push(job);
      if (queue.size() !== accepted.length) return "size";
    }
    for (const job of accepted) if (queue.take() !== job) return "order";
    return queue.take() === "" && queue.size() === 0 ? "ok" : "empty";
  }
}

// ---- The program around your classes. ----
class OddQueue extends JobQueue {
  constructor(kind, limit) {
    super();
    Object.assign(this, { kind, limit, jobs: [], ghosts: 0 });
  }
  offer(job) {
    const full = this.jobs.length >= this.limit;
    if (full && (this.kind === "silent" || this.kind === "liar")) {
      if (this.kind === "liar") this.ghosts++;
      return true;
    }
    this.jobs.push(job);
    return !(full && this.kind === "keeper");
  }
  take() {
    if (!this.jobs.length) {
      this.ghosts = Math.max(0, this.ghosts - 1);
      return "";
    }
    if (this.kind === "sticky" && this.jobs.length === 1) return this.jobs[0];
    return this.kind === "stack" ? this.jobs.pop() : this.jobs.shift();
  }
  size() {
    return this.jobs.length + this.ghosts;
  }
}

function make(kind, limit) {
  if (kind === "plain") return new PlainQueue();
  if (kind === "bounded") return new BoundedQueue(limit);
  return kind === "norepeat" ? new NoRepeatQueue() : new OddQueue(kind, limit);
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let queue = new PlainQueue();
for (const row of rows.slice(1)) {
  const [what, a, limit, ...jobs] = row.trim().split(" ");
  if (what === "new") queue = make(a, Number(limit));
  else if (what === "offer") out.push(queue.offer(a) ? "in" : "refused");
  else if (what === "take") out.push(queue.take() || "-");
  else if (what === "size") out.push(queue.size());
  else out.push(new QueueCheck().firstBroken(make(a, Number(limit)), jobs));
}
console.log(out.join("\n"));
