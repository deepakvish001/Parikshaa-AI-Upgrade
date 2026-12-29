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
  constructor(words) {
    super(); // TODO
  }

  render() {
    return "";
  }

  select(tag, cls) {
    return [];
  }

  replace(old, fresh) {
    return false;
  }

  copy() {
    return this;
  }
}

class Element extends PageNode {
  constructor(tag, classes) {
    super();
  }

  append(node) {}
  addClass(cls) {}
  render() {
    return "";
  }

  select(tag, cls) {
    return [];
  }

  replace(old, fresh) {
    return false;
  }

  copy() {
    return this;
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
