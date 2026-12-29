class User {
  #role;
  constructor(role) {
    this.#role = role;
  }

  role() {
    return this.#role;
  }

  setRole(role) {
    this.#role = role;
  }
}

class Report {
  title() {
    throw new Error("write title in your class");
  }

  read(section) {
    throw new Error("write read in your class");
  }

  write(section, text) {
    throw new Error("write write in your class");
  }

  clear(section) {
    throw new Error("write clear in your class");
  }
}

class AccessRules {
  allow(role, action) {} // TODO
  forbid(role, action) {}
  can(role, action) {
    return false;
  }
}

class GuardedReport extends Report {
  constructor(real, user, rules) {
    super();
  }

  title() {
    return "";
  }

  read(section) {
    return "";
  }

  write(section, text) {
    return "";
  }

  clear(section) {
    return "";
  }
}

// ---- The program around your classes. ----
class FileReport extends Report {
  texts = new Map();
  log = [];
  constructor(name) {
    super();
    this.name = name;
  }

  title() {
    this.log.push("title");
    return this.name + "-report";
  }

  read(section) {
    this.log.push("read:" + section);
    return this.texts.get(section) ?? "none";
  }

  write(section, text) {
    this.log.push("write:" + section);
    this.texts.set(section, text);
    return "saved";
  }

  clear(section) {
    this.log.push("clear:" + section);
    return this.texts.delete(section) ? "cleared" : "none";
  }
}

class SealedReport extends FileReport {
  read(section) {
    super.read(section);
    return "sealed";
  }

  write(section, text) {
    super.write(section, text);
    return "sealed";
  }

  clear(section) {
    super.clear(section);
    return "sealed";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rules = new AccessRules();
const reports = { sales: new FileReport("sales"), salary: new SealedReport("salary") };
const users = new Map();
const guards = new Map();
const guard = (name, report) => {
  const key = name + " " + report;
  if (!guards.has(key)) guards.set(key, new GuardedReport(reports[report], users.get(name), rules));
  return guards.get(key);
};

for (const row of rows.slice(1)) {
  const [cmd, a, b, c, d] = row.trim().split(" ");
  if (cmd === "allow") rules.allow(a, b);
  else if (cmd === "forbid") rules.forbid(a, b);
  else if (cmd === "can") out.push(rules.can(a, b) ? "yes" : "no");
  else if (cmd === "user") {
    if (users.has(a)) users.get(a).setRole(b);
    else users.set(a, new User(b));
  } else if (cmd === "title") out.push(guard(a, b).title());
  else if (cmd === "read") out.push(guard(a, b).read(c));
  else if (cmd === "write") out.push(guard(a, b).write(c, d));
  else if (cmd === "clear") out.push(guard(a, b).clear(c));
  else if (cmd === "lend") out.push(new GuardedReport(guard(a, c), users.get(b), rules).read(d));
  else {
    out.push(reports[a].log.join(" ") || "-");
    reports[a].log = [];
  }
}

console.log(out.join("\n"));
