class Group {
  constructor(names) {
    this.names = names;
    this.logs = new Map(names.map((name) => [name, []])); // lists of { term, item }
    this.up = new Set(names);
    this.primary = names[0]; // null when there is none
    this.term = 1;
    this.last = []; // the log of the last primary
  }

  /** How many writes the two logs share from the beginning. */
  static common(a, b) {
    let n = 0;
    while (n < a.length && n < b.length && a[n].term === b[n].term && a[n].item === b[n].item) n += 1;
    return n;
  }

  static moreAdvanced(a, b) {
    const [termA, termB] = [a, b].map((log) => log.at(-1)?.term ?? 0);
    return termA !== termB ? termA > termB : a.length > b.length;
  }

  promote() {
    this.primary = null;
    for (const name of this.names) {
      if (!this.up.has(name)) continue;
      if (this.primary === null || Group.moreAdvanced(this.logs.get(name), this.logs.get(this.primary))) this.primary = name;
    }
    if (this.primary === null) return [null, []];
    this.term += 1;
    const same = Group.common(this.last, this.logs.get(this.primary));
    return [this.primary, this.last.slice(same).map(({ item }) => item)];
  }

  write(item) {
    if (this.primary === null) return false;
    this.logs.get(this.primary).push({ term: this.term, item });
    return true;
  }

  copy(name, n) {
    const mine = this.logs.get(name);
    const full = this.logs.get(this.primary);
    const same = Group.common(mine, full);
    this.logs.set(name, full.slice(0, same + n));
    return mine.slice(same).map(({ item }) => item);
  }

  crash(name) {
    this.up.delete(name);
    if (name !== this.primary) return null;
    this.last = [...this.logs.get(name)];
    return this.promote();
  }

  back(name) {
    this.up.add(name);
    return this.primary === null ? this.promote() : null;
  }

  log() {
    return this.primary === null ? [] : this.logs.get(this.primary).map(({ item }) => item);
  }
}

// ---- The program around your class. ----
const show = (items) => items.join(" ") || "-";

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const names = lines[1].split(" ");
  const group = new Group([...names]);
  const up = new Set(names);
  let primary = names[0];
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, name, n] = line.split(" ");
    if (kind === "write") {
      out.push(group.write(name) ? "taken" : "refused");
    } else if (kind === "log") {
      out.push(`log ${show(group.log())}`);
    } else if (kind === "copy") {
      if (primary === null || name === primary || !up.has(name)) out.push("skipped");
      else out.push(`${name} drops ${show(group.copy(name, Number(n)))}`);
    } else {
      const down = kind === "crash";
      if (down) up.delete(name);
      else up.add(name);
      const result = down ? group.crash(name) : group.back(name);
      let text = `${name} ${down ? "down" : "up"}`;
      if (result !== null) {
        primary = result[0];
        text += `, primary ${primary ?? "none"}, lost ${show(result[1])}`;
      }
      out.push(text);
    }
  }
  console.log(out.join("\n"));
}

main();
