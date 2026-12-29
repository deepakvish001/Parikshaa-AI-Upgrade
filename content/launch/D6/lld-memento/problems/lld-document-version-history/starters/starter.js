class Change {
  constructor(section, text) {
    this.section = section;
    this.text = text; // "" = erased
  }
}

class Vault {
  put(version, changes) {
    throw new Error("write put in your class");
  }

  get(version) {
    throw new Error("write get in your class");
  }

  remove(version) {
    throw new Error("write remove in your class");
  }

  versions() {
    throw new Error("write versions in your class");
  }
}

class History {
  constructor(vault) {} // TODO
  write(section, text) {}
  erase(section) {
    return false;
  }

  now() {
    return [];
  }

  commit() {
    return 0;
  }

  rebuild(version) {
    return [];
  }

  goTo(version) {
    return false;
  }

  drop(version) {
    return false;
  }
}

// ---- The program around your classes. ----
class Drawer extends Vault {
  lists = new Map();
  put(version, changes) {
    this.lists.set(version, [...changes]);
  }

  get(version) {
    return [...this.lists.get(version)];
  }

  remove(version) {
    this.lists.delete(version);
  }

  versions() {
    return [...this.lists.keys()].sort((a, b) => a - b);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const yes = (b) => (b ? "yes" : "no");
const out = [];
const vault = new Drawer();
let h = new History(vault);
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  const v = Number(a);
  if (name === "write") h.write(a, b);
  else if (name === "erase") out.push(yes(h.erase(a)));
  else if (name === "now") out.push(h.now().join(" ") || "-");
  else if (name === "commit") out.push(h.commit());
  else if (name === "goto") out.push(yes(h.goTo(v)));
  else if (name === "drop") out.push(yes(h.drop(v)));
  else if (name === "size") out.push([...vault.lists.values()].reduce((sum, l) => sum + l.length, 0));
  else if (name === "reopen") h = new History(vault);
  else if (!vault.lists.has(v)) out.push("unknown");
  else if (name === "rebuild") out.push(h.rebuild(v).join(" ") || "-");
  else out.push(vault.lists.get(v).map((c) => (c.text ? `${c.section}:${c.text}` : `${c.section}!`)).join(" ") || "-");
}

console.log(out.join("\n"));
