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

class Member {
  constructor(name) {
    this.name = name;
    this.follows = new Set();
    this.blocked = new Set();
    this.hidden = new Set();
    this.filters = [];
  }
  sees(post) {
    if (post.author !== this.name && !this.follows.has(post.author)) return false;
    return !this.hidden.has(post.id) && this.filters.every((f) => f.allows(post));
  }
}

class Network {
  #members = new Map();
  #posts = new Map();
  #made = 0;
  join(name) {
    if (this.#members.has(name)) return false;
    this.#members.set(name, new Member(name));
    return true;
  }
  #pair(name, other) {
    const pair = [this.#members.get(name), this.#members.get(other)];
    return name !== other && pair[0] && pair[1] ? pair : null;
  }
  follow(name, other) {
    const pair = this.#pair(name, other);
    if (!pair) return false;
    const [me, them] = pair;
    if (me.follows.has(other) || me.blocked.has(other) || them.blocked.has(name)) return false;
    me.follows.add(other);
    return true;
  }
  unfollow(name, other) {
    const pair = this.#pair(name, other);
    return pair !== null && pair[0].follows.delete(other);
  }
  block(name, other) {
    const pair = this.#pair(name, other);
    if (!pair || pair[0].blocked.has(other)) return false;
    pair[0].blocked.add(other);
    pair[0].follows.delete(other);
    pair[1].follows.delete(name);
    return true;
  }
  unblock(name, other) {
    const pair = this.#pair(name, other);
    return pair !== null && pair[0].blocked.delete(other);
  }
  post(name, text) {
    if (!this.#members.has(name)) return 0;
    this.#made += 1;
    this.#posts.set(this.#made, new Post(this.#made, name, text));
    return this.#made;
  }
  editPost(name, id, text) {
    const post = this.#posts.get(id);
    if (!post || post.author !== name) return false;
    post.text = text;
    return true;
  }
  deletePost(name, id) {
    return this.#posts.get(id)?.author === name && this.#posts.delete(id);
  }
  hide(name, id) {
    const me = this.#members.get(name);
    if (!me || !this.#posts.has(id) || me.hidden.has(id)) return false;
    me.hidden.add(id);
    return true;
  }
  addFilter(name, filter) {
    const me = this.#members.get(name);
    if (!me) return false;
    me.filters.push(filter);
    return true;
  }
  #feed(name) {
    const me = this.#members.get(name);
    if (!me) return [];
    return [...this.#posts.values()].reverse().filter((post) => me.sees(post)).map((post) => post.id);
  }
  page(name, before, size) {
    const rest = this.#feed(name).filter((id) => before === 0 || id < before);
    const items = rest.slice(0, size);
    return new Page(items, rest.length > size ? items[size - 1] : 0);
  }
  newer(name, after) {
    return this.#feed(name).filter((id) => id > after).length;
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
