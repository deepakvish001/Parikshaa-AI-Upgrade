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

class BoundedQueue extends PlainQueue {
  #limit;
  constructor(limit) {
    super();
    this.#limit = limit;
  }

  offer(job) {
    if (this.size() < this.#limit) super.offer(job);
    return true;
  }
}

class NoRepeatQueue extends PlainQueue {
  #seen = new Set();
  offer(job) {
    if (!this.#seen.has(job)) super.offer(job);
    this.#seen.add(job);
    return true;
  }
}

class QueueCheck {
  firstBroken(queue, jobs) {
    return "ok"; // TODO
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
