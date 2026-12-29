class Board {
  show(department, token) {
    throw new Error("write show in your class");
  }
}

class Department {
  #name;
  #given = 0;
  #urgent = new Map(); // patient -> token, in order
  #normal = new Map();
  constructor(name) {
    this.#name = name;
  }
  join(patient, urgent) {
    const token = `${this.#name}-${++this.#given}`;
    (urgent ? this.#urgent : this.#normal).set(patient, token);
    return token;
  }
  makeUrgent(patient) {
    if (this.#urgent.has(patient)) return false;
    this.#urgent.set(patient, this.#normal.get(patient));
    this.#normal.delete(patient);
    return true;
  }
  /** Takes the patient out; true when it was an emergency. */
  drop(patient) {
    this.#normal.delete(patient);
    return this.#urgent.delete(patient);
  }
  line() {
    return [...this.#urgent, ...this.#normal];
  }
}

class QueueDesk {
  #board;
  #departments = new Map();
  #place = new Map(); // patient -> department
  constructor(board) {
    this.#board = board;
  }
  addDepartment(name) {
    if (this.#departments.has(name)) return false;
    this.#departments.set(name, new Department(name));
    return true;
  }
  arrive(department, patient) {
    const to = this.#departments.get(department);
    return !to || this.#place.has(patient) ? "none" : this.#join(to, patient, false);
  }
  #join(department, patient, urgent) {
    this.#place.set(patient, department);
    return department.join(patient, urgent);
  }
  emergency(patient) {
    return this.#place.has(patient) && this.#place.get(patient).makeUrgent(patient);
  }
  move(patient, department) {
    const from = this.#place.get(patient);
    const to = this.#departments.get(department);
    if (!from || !to || from === to) return "none";
    return this.#join(to, patient, from.drop(patient));
  }
  leave(patient) {
    if (!this.#place.has(patient)) return false;
    this.#place.get(patient).drop(patient);
    return this.#place.delete(patient);
  }
  callNext(department) {
    const line = this.#departments.get(department)?.line() ?? [];
    if (line.length === 0) return "none";
    const [patient, token] = line[0];
    this.leave(patient);
    this.#board.show(department, token);
    return token;
  }
  waiting(department) {
    return (this.#departments.get(department)?.line() ?? []).map(([, token]) => token);
  }
}

// ---- The program around your classes. ----
class WallBoard extends Board {
  shown = [];
  show(department, token) {
    this.shown.push(`${department}:${token}`);
  }
}

function text(answer) {
  if (typeof answer === "boolean") return answer ? "yes" : "no";
  if (Array.isArray(answer)) return answer.splice(0).join(" ") || "-";
  return answer;
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const boards = [new WallBoard(), new WallBoard()];
const desks = boards.map((b) => new QueueDesk(b));
const methods = { dept: "addDepartment", next: "callNext" };
let k = 0;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "hospital") k = Number(a[0]) - 1;
  else out.push(text(name === "board" ? boards[k].shown : desks[k][methods[name] ?? name](...a)));
}
console.log(out.join("\n"));
