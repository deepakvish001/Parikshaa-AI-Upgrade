class NewServer {
  constructor(start) {
    this.start = start;
    this.news = new Map(); // key -> { number, value }, the newest change known; value null is a delete
    this.arrived = new Set(); // numbers brought by change()
  }

  keep(number, key, value) {
    const known = this.news.get(key);
    if (known === undefined || number > known.number) this.news.set(key, { number, value });
  }

  page(rows) {
    for (const [key, number, value] of rows) this.keep(number, key, value);
  }

  change(number, key, value) {
    this.arrived.add(number);
    this.keep(number, key, value);
  }

  missing(last) {
    const gone = [];
    for (let n = this.start + 1; n <= last; n++) if (!this.arrived.has(n)) gone.push(n);
    return gone;
  }

  rows() {
    const rows = [];
    for (const [key, { value }] of this.news) if (value !== null) rows.push([key, value]);
    return rows.sort(([a], [b]) => a - b);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const old = new Map(); // the old server: key -> [key, number, value]
  const log = []; // all changes: [key, value]
  const sorted = () => [...old.values()].sort(([a], [b]) => a - b);
  const pages = [];
  const landed = new Set();
  let [fresh, moved, ended, cursor] = [null, false, false, 0];
  const out = [];
  for (const line of lines.slice(1)) {
    const [kind, ...words] = line.split(" ");
    const [n, cylinders] = words.map(Number);
    if (kind === "put" || kind === "del") {
      const value = kind === "put" ? cylinders : null;
      log.push([n, value]);
      if (moved) fresh.change(log.length, n, value);
      else if (value === null) old.delete(n);
      else old.set(n, [n, log.length, value]);
    } else if (kind === "start") {
      fresh = new NewServer(log.length);
    } else if (kind === "read") {
      const page = sorted().filter(([key]) => key > cursor).slice(0, n);
      pages.push(page);
      if (page.length > 0) cursor = page.at(-1)[0];
      if (page.length < n) ended = true;
    } else if (kind === "land") {
      landed.add(n);
      fresh.page(pages[n - 1].map((row) => [...row]));
    } else if (kind === "send") {
      fresh.change(n, ...log[n - 1]);
    } else if (kind === "switch") {
      if (!ended || landed.size < pages.length) {
        out.push("copy not done");
        continue;
      }
      const gone = fresh.missing(log.length);
      moved = gone.length === 0;
      out.push(moved ? "switched" : `missing ${gone.join(" ")}`);
    } else {
      const rows = moved ? fresh.rows() : sorted().map(([key, , value]) => [key, value]);
      out.push(rows.map(([key, value]) => `${key}=${value}`).join(" ") || "-");
    }
  }
  console.log(out.join("\n"));
}

main();
