class Teacher {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  hours() {
    return 0;
  }
}

class Department {
  constructor(name) {}
  open(name) {
    return new Department(name);
  }

  path() {
    return "";
  }

  setHead(teacher) {}
  head() {
    return null;
  }

  engage(teacher, hours) {
    return false;
  }

  hours() {
    return 0;
  }

  people() {
    return [];
  }

  close() {}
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
