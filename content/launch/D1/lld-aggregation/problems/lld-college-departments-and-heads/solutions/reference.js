class Teacher {
  static LIMIT = 20;
  #name;
  #hours = 0;
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  hours() {
    return this.#hours;
  }
  changeHours(change) {
    if (this.#hours + change > Teacher.LIMIT) return false;
    this.#hours += change;
    return true;
  }
}

class Department {
  #name;
  #parent = null;
  #children = [];
  #head = null;
  #teaching = new Map(); // teacher -> hours here
  constructor(name) {
    this.#name = name;
  }
  open(name) {
    const child = new Department(name);
    child.#parent = this;
    this.#children.push(child);
    return child;
  }
  path() {
    return this.#parent ? `${this.#parent.path()}/${this.#name}` : this.#name;
  }
  setHead(teacher) {
    this.#head = teacher;
  }
  head() {
    return this.#head ?? this.#parent?.head() ?? null;
  }
  engage(teacher, hours) {
    if (!teacher.changeHours(hours - (this.#teaching.get(teacher) ?? 0))) return false;
    this.#teaching.set(teacher, hours);
    return true;
  }
  hours() {
    let sum = 0;
    for (const h of this.#teaching.values()) sum += h;
    for (const child of this.#children) sum += child.hours();
    return sum;
  }
  people() {
    const names = new Set();
    this.#collect(names);
    return [...names].sort();
  }
  #collect(names) {
    if (this.#head) names.add(this.#head.name());
    for (const teacher of this.#teaching.keys()) names.add(teacher.name());
    for (const child of this.#children) child.#collect(names);
  }
  close() {
    for (const child of [...this.#children]) child.close();
    for (const [teacher, hours] of this.#teaching) teacher.changeHours(-hours);
    this.#teaching.clear();
    this.#head = null;
    if (this.#parent) this.#parent.#children = this.#parent.#children.filter((c) => c !== this);
    this.#parent = null;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const departments = new Map();
const teachers = new Map();
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  const staff = name === "head" || name === "engage";
  const department = departments.get(a);
  const teacher = teachers.get(staff ? b : a);
  if (name === "teacher") {
    if (teacher) out.push("taken");
    else teachers.set(a, new Teacher(a));
  } else if (name === "top" || name === "open") {
    if (department) out.push("taken");
    else if (name === "top") departments.set(a, new Department(b));
    else if (!departments.has(b)) out.push("unknown");
    else departments.set(a, departments.get(b).open(c));
  } else if (name === "load") out.push(teacher ? teacher.hours() : "unknown");
  else if (!department || (staff && !teacher)) out.push("unknown");
  else if (name === "head") department.setHead(teacher);
  else if (name === "engage") out.push(department.engage(teacher, Number(c)) ? "yes" : "no");
  else if (name === "who") out.push(department.head() ? department.head().name() : "nobody");
  else if (name === "path") out.push(department.path());
  else if (name === "hours") out.push(department.hours());
  else if (name === "people") out.push(department.people().join(" ") || "-");
  else department.close();
}
console.log(out.join("\n"));
