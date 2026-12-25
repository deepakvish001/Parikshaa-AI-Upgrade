class Scheduler {
  constructor() {
    this.time = 0;
    this.count = 0;
    this.waiting = new Map();
  }
  now() {
    return this.time;
  }
  schedule(id, delay, priority, fn) {
    const old = this.waiting.get(id);
    this.waiting.set(id, { id, due: this.time + delay, priority, seq: old ? old.seq : this.count++, fn });
  }
  cancel(id) {
    return this.waiting.delete(id);
  }
  runUntil(t) {
    for (;;) {
      let best = null;
      for (const task of this.waiting.values()) {
        if (task.due > t) continue;
        if (best === null || task.due < best.due || (task.due === best.due && (task.priority > best.priority || (task.priority === best.priority && task.seq < best.seq)))) best = task;
      }
      if (best === null) break;
      this.waiting.delete(best.id);
      this.time = best.due;
      best.fn();
    }
    this.time = t;
  }
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(rows[0]);
const cabin = new Scheduler();
const out = [];
const cancel = (id) => out.push("cancel " + id + (cabin.cancel(id) === true ? " yes" : " no"));
const report = (id) => () => out.push(id + " " + cabin.now());
for (let i = 1; i <= q; i++) {
  const w = rows[i].split(" ");
  if (w[0] === "add") {
    const [, id, delay, p, what, c, d, r] = w;
    cabin.schedule(id, Number(delay), Number(p), () => {
      report(id)();
      if (what === "spawn") cabin.schedule(c, Number(d), Number(r), report(c));
      else if (what === "kill") cancel(c);
    });
  } else if (w[0] === "cancel") cancel(w[1]);
  else {
    cabin.runUntil(cabin.now() + Number(w[1]));
    out.push("now " + cabin.now());
  }
}
console.log(out.join("\n"));
