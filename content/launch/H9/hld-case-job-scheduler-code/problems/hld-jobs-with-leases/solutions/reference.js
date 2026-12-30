class Scheduler {
  constructor(jobs, lease, pause, tries) {
    Object.assign(this, { lease, pause, tries });
    this.jobs = new Map(); // in the order of the list
    for (const { name, at, every, after } of jobs) {
      // live: the last claim not answered; from: no claim before this time
      this.jobs.set(name, { name, due: at, every, after: after.map((other) => this.jobs.get(other)), done: 0, used: 0, live: null, from: 0 });
    }
    this.owner = []; // claim n is at n - 1
  }

  canStart(job, now) {
    if (job.done > 0 && job.every === 0) return false;
    if (job.due > now || job.from > now || job.used >= this.tries) return false;
    return job.after.every((other) => other.done > job.done);
  }

  claim(now) {
    let best = null;
    for (const job of this.jobs.values()) if (this.canStart(job, now) && (best === null || job.due < best.due)) best = job;
    if (best === null) return null;
    const number = this.owner.push(best);
    best.used += 1;
    best.live = number;
    best.from = now + this.lease;
    return { name: best.name, number };
  }

  finish(now, number, ok) {
    const job = this.owner[number - 1];
    if (job.live !== number || now >= job.from) return "late";
    job.live = null;
    if (ok) {
      job.done += 1;
      job.due += job.every;
      job.used = job.from = 0;
      return "done";
    }
    job.from = now + this.pause;
    return job.used < this.tries ? "retry" : "stopped";
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const settings = lines[1].split(" ").map(Number);
  const jobs = [];
  const held = new Map();
  const out = [];
  let scheduler = null;
  for (const line of lines.slice(2)) {
    const [word, ...rest] = line.split(" ");
    if (word === "job") {
      const [name, at, every, after] = rest;
      jobs.push({ name, at: Number(at), every: Number(every), after: after === "-" ? [] : after.split(",") });
      continue;
    }
    scheduler ??= new Scheduler(jobs, ...settings);
    const now = Number(rest[0]);
    const worker = rest[1];
    const number = held.get(worker);
    held.delete(worker);
    if (word === "claim") {
      const got = scheduler.claim(now);
      if (got !== null) held.set(worker, got.number);
      out.push(got === null ? `${worker} none` : `${worker} ${got.name} ${got.number}`);
    } else {
      out.push(`${worker} ${number === undefined ? "nothing" : scheduler.finish(now, number, word === "ok")}`);
    }
  }
  console.log(out.join("\n"));
}

main();
