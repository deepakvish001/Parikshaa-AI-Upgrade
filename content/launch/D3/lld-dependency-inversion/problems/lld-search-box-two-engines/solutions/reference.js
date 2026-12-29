class TitleSource {
  titles(word, limit) {
    throw new Error("write titles in your class");
  }
}

class WordIndex {
  lookup(word) {
    throw new Error("the engine writes this");
  }
  titleOf(id) {
    throw new Error("the engine writes this");
  }
}

class PageServer {
  query(word, page) {
    throw new Error("the engine writes this");
  }
}

class IndexTitles extends TitleSource {
  #index;
  constructor(index) {
    super();
    this.#index = index;
  }
  titles(word, limit) {
    const ids = this.#index.lookup(word).slice(0, limit);
    return ids.map((id) => this.#index.titleOf(id));
  }
}

class ServerTitles extends TitleSource {
  #server;
  constructor(server) {
    super();
    this.#server = server;
  }
  titles(word, limit) {
    const found = [];
    for (let page = 0; found.length < limit; page++) {
      const group = this.#server.query(word, page);
      found.push(...group);
      if (group.length < 3) break;
    }
    return found.slice(0, limit);
  }
}

class SearchBox {
  #source;
  #limit;
  #last = null;
  #answer = [];
  constructor(source, limit) {
    this.#source = source;
    this.#limit = limit;
  }
  type(word) {
    if (word.length < 2) return [];
    if (word !== this.#last) {
      this.#answer = this.#source.titles(word, this.#limit);
      this.#last = word;
    }
    return [...this.#answer];
  }
  switchTo(source) {
    this.#source = source;
    this.#last = null;
  }
}

// ---- The program around your classes. ----
const library = { pages: [], calls: 0 };
const hits = (word) => {
  library.calls++;
  return library.pages.map((p, i) => i).filter((i) => library.pages[i].words.includes(word));
};

class Index extends WordIndex {
  lookup(word) {
    return hits(word);
  }
  titleOf(id) {
    library.calls++;
    return library.pages[id].title;
  }
}

class Server extends PageServer {
  query(word, page) {
    const ids = hits(word).reverse().slice(page * 3, page * 3 + 3);
    return ids.map((i) => library.pages[i].title);
  }
}

class HouseTitles extends TitleSource {
  titles(word, limit) {
    const all = hits(word).map((i) => library.pages[i].title);
    return all.sort().slice(0, limit);
  }
}

const source = (engine) => {
  if (engine === "index") return new IndexTitles(new Index());
  return engine === "server" ? new ServerTitles(new Server()) : new HouseTitles();
};

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let box = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "page") library.pages.push({ title: a[0], words: a.slice(2) });
  else if (name === "box") box = new SearchBox(source(a[0]), Number(a[1]));
  else if (name === "switch") box.switchTo(source(a[0]));
  else if (name === "type") {
    const got = box.type(a[0]);
    out.push(got.join(" ") || "-");
    got.length = 0;
  } else {
    out.push(library.calls);
    library.calls = 0;
  }
}
console.log(out.join("\n"));
