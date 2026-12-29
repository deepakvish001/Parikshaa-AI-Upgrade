class PageNode {
  render() {
    throw new Error("write render in your class");
  }
  select(tag, cls) {
    throw new Error("write select in your class");
  }
  replace(old, fresh) {
    throw new Error("write replace in your class");
  }
  copy() {
    throw new Error("write copy in your class");
  }
}

class Text extends PageNode {
  #words;
  constructor(words) {
    super();
    this.#words = words;
  }
  render() {
    return this.#words;
  }
  select(tag, cls) {
    return [];
  }
  replace(old, fresh) {
    return false;
  }
  copy() {
    return new Text(this.#words);
  }
}

class Element extends PageNode {
  #tag;
  #classes;
  #nodes = [];
  constructor(tag, classes) {
    super();
    this.#tag = tag;
    this.#classes = [...classes];
  }
  append(node) {
    this.#nodes.push(node);
  }
  addClass(cls) {
    if (!this.#classes.includes(cls)) this.#classes.push(cls);
  }
  render() {
    const mark = this.#classes.length > 0 ? ` class="${this.#classes.join(" ")}"` : "";
    return `<${this.#tag}${mark}>${this.#nodes.map((n) => n.render()).join("")}</${this.#tag}>`;
  }
  select(tag, cls) {
    const mine = (tag === "*" || tag === this.#tag) && (cls === "*" || this.#classes.includes(cls));
    return [...(mine ? [this] : []), ...this.#nodes.flatMap((n) => n.select(tag, cls))];
  }
  replace(old, fresh) {
    for (const [i, node] of this.#nodes.entries()) {
      if (node === old) {
        this.#nodes[i] = fresh.copy();
        return true;
      }
      if (node.replace(old, fresh)) return true;
    }
    return false;
  }
  copy() {
    const twin = new Element(this.#tag, this.#classes);
    this.#nodes.forEach((n) => twin.append(n.copy()));
    return twin;
  }
}

// ---- The program around your classes. ----
class Frame extends PageNode {
  inner = null;
  append(node) {
    this.inner = node;
  }
  render() {
    return `{${this.inner ? this.inner.render() : ""}}`;
  }
  select(tag, cls) {
    return this.inner ? this.inner.select(tag, cls) : [];
  }
  replace(old, fresh) {
    if (!this.inner) return false;
    if (this.inner !== old) return this.inner.replace(old, fresh);
    this.inner = fresh.copy();
    return true;
  }
  copy() {
    const twin = new Frame();
    twin.inner = this.inner && this.inner.copy();
    return twin;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const nodes = new Map();
for (const row of rows.slice(1)) {
  const [name, key, a, b, c] = row.trim().split(" ");
  if (name === "element" || name === "text" || name === "frame") {
    let node = name === "text" ? new Text(b) : new Frame();
    if (name === "element") {
      const classes = c === "-" ? [] : c.split(",");
      node = new Element(b, classes);
      classes.push("late");
    }
    nodes.set(key, node);
    if (a !== "-") nodes.get(a).append(node);
  } else if (name === "render") {
    out.push(nodes.get(key).render());
  } else if (name === "replace") {
    out.push(nodes.get(key).replace(nodes.get(a), nodes.get(b)) ? "replaced" : "absent");
  } else {
    const found = nodes.get(key).select(a, b);
    out.push(found.length);
    for (const e of found) {
      if (name === "mark") e.addClass(c);
      else out.push(e.render());
    }
  }
}
console.log(out.join("\n"));
