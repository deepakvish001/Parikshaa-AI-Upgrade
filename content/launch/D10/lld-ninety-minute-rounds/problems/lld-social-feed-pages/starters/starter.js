class Post {
  constructor(id, author, text) {
    this.id = id;
    this.author = author;
    this.text = text;
  }
}

class Page {
  constructor(items, next) {
    this.items = items;
    this.next = next;
  }
}

class Filter {
  allows(post) {
    throw new Error("write allows in your class");
  }
}

class Network {
  join(name) {
    return false; // TODO
  }

  follow(name, other) {
    return false;
  }

  unfollow(name, other) {
    return false;
  }

  block(name, other) {
    return false;
  }

  unblock(name, other) {
    return false;
  }

  post(name, text) {
    return 0;
  }

  editPost(name, id, text) {
    return false;
  }

  deletePost(name, id) {
    return false;
  }

  hide(name, id) {
    return false;
  }

  addFilter(name, filter) {
    return false;
  }

  page(name, before, size) {
    return new Page([], 0);
  }

  newer(name, after) {
    return 0;
  }
}

// ---- The program around your classes. ----
class NoWord extends Filter {
  constructor(word) {
    super();
    this.word = word;
  }

  allows(post) {
    return !post.text.includes(this.word);
  }
}

class NoAuthor extends Filter {
  constructor(name) {
    super();
    this.name = name;
  }

  allows(post) {
    return post.author !== this.name;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const nets = new Map([["main", new Network()]]);
let n = nets.get("main");
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "net") {
    if (!nets.has(a)) nets.set(a, new Network());
    n = nets.get(a);
  } else if (name === "post") out.push(n.post(a, b));
  else if (name === "newer") out.push(n.newer(a, Number(b)));
  else if (name === "page") {
    const page = n.page(a, Number(b), Number(c));
    out.push(`${page.items.join(" ") || "-"} next ${page.next}`);
  } else {
    let ok;
    if (name === "edit") ok = n.editPost(a, Number(b), c);
    else if (name === "delete") ok = n.deletePost(a, Number(b));
    else if (name === "hide") ok = n.hide(a, Number(b));
    else if (name === "noword") ok = n.addFilter(a, new NoWord(b));
    else if (name === "noauthor") ok = n.addFilter(a, new NoAuthor(b));
    else ok = n[name](a, b);
    out.push(ok ? "yes" : "no");
  }
}

console.log(out.join("\n"));
