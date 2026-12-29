class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

const LEVEL = { none: 0, read: 1, write: 2 };

class Item {
  #topOwner;
  constructor(name, isFolder, parent, topOwner = "") {
    this.name = name;
    this.isFolder = isFolder;
    this.parent = parent;
    this.#topOwner = topOwner;
    this.shared = new Map();
    this.inside = new Map();
    if (parent) parent.inside.set(name, this);
  }
  isWithin(other) {
    for (let at = this; at; at = at.parent) if (at === other) return true;
    return false;
  }
  owner() {
    return this.parent ? this.parent.owner() : this.#topOwner;
  }
  levelOf(user) {
    if (user === this.owner()) return LEVEL.write;
    for (let at = this; at; at = at.parent) if (at.shared.has(user)) return at.shared.get(user);
    return LEVEL.none;
  }
}

class Link {
  #level;
  #ends;
  constructor(item, maker, level, ends) {
    this.item = item;
    this.maker = maker;
    this.#level = level;
    this.#ends = ends;
  }
  levelOn(asked, now) {
    if (now >= this.#ends || !asked.isWithin(this.item)) return LEVEL.none;
    return Math.min(this.#level, asked.levelOf(this.maker));
  }
}

class Drive {
  #clock;
  #items = new Map();
  #links = new Map();
  #made = 0;
  constructor(clock) {
    this.#clock = clock;
  }
  openSpace(user, folder) {
    if (this.#items.has(folder)) return false;
    this.#items.set(folder, new Item(folder, true, null, user));
    return true;
  }
  addFolder(user, item, folder) {
    return this.#add(user, item, folder, true);
  }
  addFile(user, item, folder) {
    return this.#add(user, item, folder, false);
  }
  #add(user, name, folder, isFolder) {
    if (this.#items.has(name) || !this.#canFill(user, folder)) return false;
    this.#items.set(name, new Item(name, isFolder, this.#items.get(folder)));
    return true;
  }
  #canFill(user, folder) {
    return this.can(user, folder, "write") && this.#items.get(folder).isFolder;
  }
  share(user, item, other, right) {
    const found = this.#items.get(item);
    if (!found || found.owner() !== user || other === user) return false;
    found.shared.set(other, LEVEL[right]);
    return true;
  }
  move(user, item, folder) {
    if (!this.can(user, item, "write") || !this.#canFill(user, folder)) return false;
    const found = this.#items.get(item);
    const goal = this.#items.get(folder);
    if (!found.parent || goal.isWithin(found)) return false;
    found.parent.inside.delete(item);
    found.parent = goal;
    goal.inside.set(item, found);
    return true;
  }
  remove(user, item) {
    if (!this.can(user, item, "write")) return false;
    const found = this.#items.get(item);
    for (const [name, link] of [...this.#links]) if (link.item.isWithin(found)) this.#links.delete(name);
    for (const each of [...this.#items.values()]) if (each.isWithin(found)) this.#items.delete(each.name);
    if (found.parent) found.parent.inside.delete(item);
    return true;
  }
  can(user, item, right) {
    const found = this.#items.get(item);
    return found !== undefined && found.levelOf(user) >= LEVEL[right];
  }
  namesIn(user, folder) {
    if (!this.can(user, folder, "read")) return [];
    return [...this.#items.get(folder).inside.keys()].filter((name) => this.can(user, name, "read")).sort();
  }
  makeLink(user, item, right, minutes) {
    if (!this.can(user, item, right)) return "";
    this.#made += 1;
    const name = `link${this.#made}`;
    this.#links.set(name, new Link(this.#items.get(item), user, LEVEL[right], this.#clock.now() + minutes));
    return name;
  }
  cutLink(user, link) {
    const found = this.#links.get(link);
    if (!found || (user !== found.maker && user !== found.item.owner())) return false;
    return this.#links.delete(link);
  }
  canByLink(link, item, right) {
    const found = this.#links.get(link);
    const asked = this.#items.get(item);
    if (!found || !asked) return false;
    return found.levelOn(asked, this.#clock.now()) >= LEVEL[right];
  }
}

// ---- The program around your classes. ----
class HandClock extends Clock {
  minute = 0;
  now() {
    return this.minute;
  }
}

const METHOD = {
  space: "openSpace", folder: "addFolder", file: "addFile", share: "share", move: "move",
  remove: "remove", can: "can", cut: "cutLink", bylink: "canByLink",
};
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const clock = new HandClock();
const drives = new Map([["main", new Drive(clock)]]);
let d = drives.get("main");
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "drive") {
    if (!drives.has(a[0])) drives.set(a[0], new Drive(clock));
    d = drives.get(a[0]);
  } else if (name === "pass") clock.minute += Number(a[0]);
  else if (name === "names") out.push(d.namesIn(a[0], a[1]).join(" ") || "-");
  else if (name === "link") out.push(d.makeLink(a[0], a[1], a[2], Number(a[3])) || "denied");
  else out.push(d[METHOD[name]](...a) ? "yes" : "no");
}
console.log(out.join("\n"));
