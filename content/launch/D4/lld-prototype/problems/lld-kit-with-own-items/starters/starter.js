class Item {
  constructor(name, count) {
    this.name = name;
    this.count = count;
  }

  use(n) {
    if (n > this.count) return false;
    this.count -= n;
    return true;
  }
}

class Kit {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  add(item) {
    return false;
  }

  find(name) {
    return null;
  }

  remove(name) {
    return false;
  }

  items() {
    return [];
  }

  clone(name) {
    return new Kit(name);
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const kits = new Map();
const say = (ok) => out.push(ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [command, name, a, b] = row.trim().split(" ");
  const kit = kits.get(name);
  if (command === "kit") kits.set(name, new Kit(name));
  else if (command === "clone") kits.set(a, kit.clone(a));
  else if (command === "add") say(kit.add(new Item(a, Number(b))));
  else if (command === "use") {
    const item = kit.find(a);
    if (item) say(item.use(Number(b)));
    else out.push("none");
  } else if (command === "remove") say(kit.remove(a));
  else {
    const listed = kit.items();
    const words = listed.map((item) => `${item.name}:${item.count}`);
    out.push(`${kit.name()} ${words.join(" ") || "-"}`);
    listed.length = 0;
  }
}

console.log(out.join("\n"));
