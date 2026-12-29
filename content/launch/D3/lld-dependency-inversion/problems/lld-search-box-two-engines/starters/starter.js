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
    return this.#index.lookup(word).map((id) => this.#index.titleOf(id));
  }
}

class ServerTitles extends TitleSource {
  constructor(server) {
    super(); // TODO
  }

  titles(word, limit) {
    return [];
  }
}

class SearchBox {
  #source;
  #limit;
  constructor(source, limit) {
    this.#source = source;
    this.#limit = limit;
  }

  type(word) {
    return this.#source.titles(word, 1000).slice(0, this.#limit);
  }

  switchTo(source) {
    this.#source = source;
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
