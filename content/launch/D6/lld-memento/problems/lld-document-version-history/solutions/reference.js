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
  #vault;
  #doc;
  constructor(vault) {
    this.#vault = vault;
    this.#doc = this.#at(this.#newest());
  }
  write(section, text) {
    this.#doc.set(section, text);
  }
  erase(section) {
    return this.#doc.delete(section);
  }
  now() {
    return History.#texts(this.#doc);
  }
  commit() {
    const newest = this.#newest();
    const changes = History.#difference(this.#at(newest), this.#doc);
    if (changes.length === 0) return 0;
    this.#vault.put(newest + 1, changes);
    return newest + 1;
  }
  rebuild(version) {
    return History.#texts(this.#at(version));
  }
  goTo(version) {
    if (!this.#vault.versions().includes(version)) return false;
    this.#doc = this.#at(version);
    return true;
  }
  drop(version) {
    const versions = this.#vault.versions();
    const i = versions.indexOf(version);
    if (i < 0 || i === versions.length - 1) return false;
    const following = versions[i + 1];
    const changes = History.#difference(this.#at(version - 1), this.#at(following));
    this.#vault.remove(version);
    this.#vault.put(following, changes);
    return true;
  }
  #newest() {
    return this.#vault.versions().at(-1) ?? 0;
  }
  #at(version) {
    const doc = new Map();
    for (const v of this.#vault.versions()) {
      if (v > version) break;
      for (const { section, text } of this.#vault.get(v)) {
        if (text === "") doc.delete(section);
        else doc.set(section, text);
      }
    }
    return doc;
  }
  static #difference(before, after) {
    return [...new Set([...before.keys(), ...after.keys()])]
      .sort()
      .filter((s) => before.get(s) !== after.get(s))
      .map((s) => new Change(s, after.get(s) ?? ""));
  }
  static #texts(doc) {
    return [...doc.keys()].sort().map((s) => `${s}:${doc.get(s)}`);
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
