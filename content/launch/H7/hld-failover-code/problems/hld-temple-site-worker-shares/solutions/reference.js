class Workers {
  constructor(total, services) {
    Object.assign(this, { total, services });
    this.count = new Map([...services.keys()].map((name) => [name, 0]));
    this.running = new Map(); // page -> service
    this.waiting = new Map(); // page -> service, in order of arrival
  }

  mayStart(service) {
    if (this.count.get(service) >= this.services.get(service).most) return false;
    let claimed = 0;
    for (const [name, { keep }] of this.services) claimed += Math.max(this.count.get(name) + (name === service ? 1 : 0), keep);
    return claimed <= this.total;
  }

  start(page, service) {
    this.running.set(page, service);
    this.count.set(service, this.count.get(service) + 1);
  }

  arrive(page, service) {
    if (this.mayStart(service)) {
      this.start(page, service);
      return "run";
    }
    const line = [...this.waiting.values()].filter((name) => name === service).length;
    if (line >= this.services.get(service).line) return "refused";
    this.waiting.set(page, service);
    return "wait";
  }

  finish(page) {
    const ended = this.running.get(page);
    this.running.delete(page);
    this.count.set(ended, this.count.get(ended) - 1);
    const open = new Set([...this.services.keys()].filter((name) => this.mayStart(name)));
    for (const [other, service] of this.waiting) {
      if (!open.has(service)) continue;
      this.waiting.delete(other);
      this.start(other, service);
      return other;
    }
    return null;
  }

  leave(page) {
    this.waiting.delete(page);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [total, s] = lines[1].split(" ").map(Number);
  const services = new Map();
  for (const line of lines.slice(2, 2 + s)) {
    const [name, ...numbers] = line.split(" ");
    const [keep, most, places] = numbers.map(Number);
    services.set(name, { keep, most, line: places });
  }
  const workers = new Workers(total, services);
  const status = new Map();
  const out = [];
  for (const line of lines.slice(2 + s)) {
    const [kind, page, service] = line.split(" ");
    if (kind === "new") {
      status.set(page, workers.arrive(page, service));
      out.push(`${page} ${status.get(page)}`);
    } else if (status.get(page) === "wait") {
      workers.leave(page);
      out.push(`${page} left`);
    } else if (status.get(page) === "run") {
      const next = workers.finish(page);
      if (next != null) status.set(next, "run");
      out.push(next == null ? `${page} done` : `${page} done ${next}`);
    }
  }
  console.log(out.join("\n"));
}

main();
