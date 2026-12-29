// Holds the items and writes down which pages it was asked for.
class PageServer {
  constructor(pageSize, items) {
    this.pageSize = pageSize;
    this.items = items;
    this.asked = [];
  }
  fetch(number) {
    this.asked.push(number);
    return this.items.slice((number - 1) * this.pageSize, number * this.pageSize);
  }
}

class PageReader {
  #server;
  constructor(server) {
    this.#server = server;
  }
  pageSize() {
    return this.#server.pageSize;
  }
  pageCount() {
    return Math.ceil(this.#server.items.length / this.#server.pageSize);
  }
  loadPage(number) {
    return this.#server.fetch(number);
  }
}

// JavaScript has no interfaces. Rows means: size(), get(index) and take(start, count).

class PagedRows extends PageReader {
  #kept = new Map();
  #page(number) {
    if (!this.#kept.has(number)) this.#kept.set(number, this.loadPage(number));
    return this.#kept.get(number);
  }
  size() {
    const pages = this.pageCount();
    return pages === 0 ? 0 : (pages - 1) * this.pageSize() + this.#page(pages).length;
  }
  get(index) {
    const found = this.take(index, 1);
    return found.length > 0 ? found[0] : "none";
  }
  take(start, count) {
    const size = this.pageSize();
    const end = Math.min(start + count, this.pageCount() * size);
    const items = [];
    for (let place = start; place < end; place++) {
      const page = this.#page(Math.floor(place / size) + 1);
      if (place % size < page.length) items.push(page[place % size]);
    }
    return items;
  }
}

// ---- The program around your classes. ----
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const servers = new Map();
const all = new Map();
const show = (list) => out.push(list.join(" ") || "-");
for (const line of lines.slice(1)) {
  const [name, who, ...a] = line.trim().split(" ");
  const rows = all.get(who);
  if (name === "open") {
    servers.set(who, new PageServer(Number(a[0]), a.slice(2)));
    all.set(who, new PagedRows(servers.get(who)));
  } else if (name === "size") out.push(rows.size());
  else if (name === "get") out.push(rows.get(Number(a[0])));
  else if (name === "take") {
    const got = rows.take(Number(a[0]), Number(a[1]));
    show(got);
    got.length = 0;
  } else if (name === "page") show(rows.loadPage(Number(a[0])));
  else {
    show(servers.get(who).asked);
    servers.get(who).asked = [];
  }
}
console.log(out.join("\n"));
