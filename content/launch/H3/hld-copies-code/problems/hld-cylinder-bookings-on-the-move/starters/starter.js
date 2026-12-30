class NewServer {
  constructor(start) {
    // TODO: what must be remembered about a key, and about the messages?
  }

  page(rows) {
  }

  change(number, key, value) {
  }

  missing(last) {
    return [];
  }

  rows() {
    return [];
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
