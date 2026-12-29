class MemberRepository {
  save(name, balance) {
    throw new Error("write save in your class");
  }
  find(name) {
    throw new Error("write find in your class");
  }
  remove(name) {
    throw new Error("write remove in your class");
  }
  names() {
    throw new Error("write names in your class");
  }
}

class Log {
  append(line) {
    throw new Error("a log knows how");
  }
  lines() {
    throw new Error("a log knows how");
  }
}

class MapRepository extends MemberRepository {
  #balances = new Map();
  save(name, balance) {
    this.#balances.set(name, balance);
  }
  find(name) {
    return this.#balances.has(name) ? this.#balances.get(name) : -1;
  }
  remove(name) {
    return this.#balances.delete(name);
  }
  names() {
    return [...this.#balances.keys()].sort();
  }
}

class LogRepository extends MemberRepository {
  #log;
  #now = new MapRepository();
  constructor(log) {
    super();
    this.#log = log;
    for (const line of log.lines()) {
      const [sign, name, balance] = line.split(" ");
      if (sign === "+") this.#now.save(name, Number(balance));
      else this.#now.remove(name);
    }
  }
  save(name, balance) {
    this.#now.save(name, balance);
    this.#log.append(`+ ${name} ${balance}`);
  }
  find(name) {
    return this.#now.find(name);
  }
  remove(name) {
    const there = this.#now.remove(name);
    if (there) this.#log.append(`- ${name}`);
    return there;
  }
  names() {
    return this.#now.names();
  }
}

class RepositoryContract {
  firstBroken(r) {
    if (r.find("nobody") !== -1 || r.remove("nobody")) return "unknown";
    r.save("ravi", 10);
    r.save("ravi", 25);
    if (r.find("ravi") !== 25) return "replace";
    if (!r.remove("ravi") || r.find("ravi") !== -1 || r.names().length > 0) return "remove";
    for (const name of ["zoya", "asha", "meena", "asha"]) r.save(name, 5);
    return r.names().join(" ") === "asha meena zoya" ? "ok" : "order";
  }
}

// ---- The program around your classes. ----
class PaperLog extends Log {
  #lines = [];
  append(line) {
    this.#lines.push(line);
  }
  lines() {
    return [...this.#lines];
  }
}

class Zero extends MapRepository {
  find(name) {
    return Math.max(0, super.find(name));
  }
}

class Liar extends MapRepository {
  remove(name) {
    super.remove(name);
    return true;
  }
}

class Old extends MapRepository {
  save(name, balance) {
    if (this.find(name) === -1) super.save(name, balance);
  }
}

class Keep extends MapRepository {
  remove(name) {
    return this.find(name) !== -1;
  }
}

class Adding extends MapRepository {
  added = [];
  save(name, balance) {
    if (this.find(name) === -1) this.added = [...this.added.filter((n) => n !== name), name];
    super.save(name, balance);
  }
  names() {
    return this.added.filter((n) => this.find(n) !== -1);
  }
}

const kinds = {
  map: () => new MapRepository(),
  log: () => new LogRepository(new PaperLog()),
  zero: () => new Zero(),
  liar: () => new Liar(),
  old: () => new Old(),
  keep: () => new Keep(),
  adding: () => new Adding(),
};
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let paper = new PaperLog();
let both = [new MapRepository(), new LogRepository(paper)];
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "new") {
    paper = new PaperLog();
    both = [new MapRepository(), new LogRepository(paper)];
  } else if (name === "reopen") both[1] = new LogRepository(paper);
  else if (name === "save") both.forEach((r) => r.save(a[0], Number(a[1])));
  else if (name === "lines") {
    const lines = paper.lines();
    out.push([lines.length, ...lines.slice(-1)].join(" "));
  } else if (name === "check") out.push(new RepositoryContract().firstBroken(kinds[a[0]]()));
  else {
    const [x, y] = both.map((r) => {
      if (name === "find") return String(r.find(a[0]));
      if (name === "remove") return r.remove(a[0]) ? "yes" : "no";
      return r.names().join(" ") || "-";
    });
    out.push(x === y ? x : `map ${x} log ${y}`);
  }
}
console.log(out.join("\n"));
