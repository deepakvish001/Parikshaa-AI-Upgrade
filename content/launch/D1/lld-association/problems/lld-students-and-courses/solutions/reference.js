class Student {
  #name;
  #courses = [];
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  enrol(course) {
    if (this.#courses.includes(course)) return false;
    this.#courses.push(course);
    course.enrol(this);
    return true;
  }
  drop(course) {
    const at = this.#courses.indexOf(course);
    if (at < 0) return false;
    this.#courses.splice(at, 1);
    course.drop(this);
    return true;
  }
  courses() {
    return [...this.#courses];
  }
}

class Course {
  #name;
  #students = [];
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  enrol(student) {
    if (this.#students.includes(student)) return false;
    this.#students.push(student);
    student.enrol(this);
    return true;
  }
  drop(student) {
    const at = this.#students.indexOf(student);
    if (at < 0) return false;
    this.#students.splice(at, 1);
    student.drop(this);
    return true;
  }
  students() {
    return [...this.#students];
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
