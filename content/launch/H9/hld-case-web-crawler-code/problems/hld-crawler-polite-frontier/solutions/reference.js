class Frontier {
  constructor(gap, deep, limit, machine) {
    Object.assign(this, { gap, deep, limit, machine });
    this.pages = new Map(); // every url that was ever queued -> { url, priority, place }
    this.queued = new Map(); // site -> its urls queued so far
    this.machines = new Map(); // name -> its waiting pages, the best first, and its clock
    for (const name of machine.values()) this.machines.set(name, { waiting: [], pause: gap, freeFrom: 0, out: false });
  }

  siteOf(url) {
    return url.split("/")[0];
  }

  machineOf(url) {
    return this.machines.get(this.machine.get(this.siteOf(url)));
  }

  /** Does page a go before page b? */
  before(a, b) {
    return a.priority > b.priority || (a.priority === b.priority && a.place < b.place);
  }

  /** Puts a page into its machine's list, which stays in order. */
  wait(page) {
    const { waiting } = this.machineOf(page.url);
    const at = waiting.findIndex((other) => this.before(page, other));
    waiting.splice(at < 0 ? waiting.length : at, 0, page);
  }

  add(url, priority, depth) {
    const site = this.siteOf(url);
    const count = this.queued.get(site) ?? 0;
    if (depth > this.deep) return "deep";
    if (this.pages.has(url)) return "seen";
    if (count >= this.limit) return "full";
    this.queued.set(site, count + 1);
    const page = { url, priority, place: this.pages.size };
    this.pages.set(url, page);
    this.wait(page);
    return "queued";
  }

  take(now) {
    let best = null;
    for (const m of this.machines.values()) {
      if (m.out || m.freeFrom > now || m.waiting.length === 0) continue;
      if (best === null || this.before(m.waiting[0], best.waiting[0])) best = m;
    }
    if (best === null) return null;
    best.out = true;
    return best.waiting.shift().url;
  }

  done(now, url, ok) {
    const m = this.machineOf(url);
    m.pause = ok ? this.gap : Math.min(2 * m.pause, 8 * this.gap);
    if (!ok) this.wait(this.pages.get(url));
    m.out = false;
    m.freeFrom = now + m.pause;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [gap, deep, limit] = lines[1].split(" ").map(Number);
  const machine = new Map();
  const outside = []; // the pages that are out, the longest first
  const out = [];
  let frontier = null;
  for (const line of lines.slice(2)) {
    const [word, ...rest] = line.split(" ");
    if (word === "host") {
      machine.set(rest[0], rest[1]);
      continue;
    }
    frontier ??= new Frontier(gap, deep, limit, machine);
    if (word === "add") {
      out.push(frontier.add(rest[0], Number(rest[1]), Number(rest[2])));
    } else if (word === "take") {
      const url = frontier.take(Number(rest[0]));
      if (url !== null) outside.push(url);
      out.push(url ?? "-");
    } else if (outside.length > 0) {
      frontier.done(Number(rest[0]), outside.shift(), word === "ok");
    }
  }
  console.log(out.join("\n"));
}

main();
