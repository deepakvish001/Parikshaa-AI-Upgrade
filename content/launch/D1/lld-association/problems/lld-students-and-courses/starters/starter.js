class Student {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  enrol(course) {
    return false;
  }

  drop(course) {
    return false;
  }

  courses() {
    return [];
  }
}

class Course {
  constructor(name) {}
  name() {
    return "";
  }

  enrol(student) {
    return false;
  }

  drop(student) {
    return false;
  }

  students() {
    return [];
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const students = new Map();
const courses = new Map();
const student = (name) => students.get(name) || students.set(name, new Student(name)).get(name);
const course = (name) => courses.get(name) || courses.set(name, new Course(name)).get(name);
const word = (answer) => out.push(answer ? "yes" : "no");
const list = (all) => out.push(all.map((x) => x.name()).join(" ") || "-");
for (const row of rows.slice(1)) {
  const [what, a, b] = row.trim().split(" ");
  if (what === "enrol") word(student(a).enrol(course(b)));
  else if (what === "admit") word(course(a).enrol(student(b)));
  else if (what === "drop") word(student(a).drop(course(b)));
  else if (what === "remove") word(course(a).drop(student(b)));
  else if (what === "courses") list(student(a).courses());
  else if (what === "students") list(course(a).students());
  else {
    student(a).courses().length = 0;
    course(b).students().length = 0;
  }
}

console.log(out.join("\n"));
