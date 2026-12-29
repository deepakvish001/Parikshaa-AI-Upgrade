class Board {
  show(department, token) {
    throw new Error("write show in your class");
  }
}

class QueueDesk {
  constructor(board) {} // TODO
  addDepartment(name) {
    return false;
  }

  arrive(department, patient) {
    return "";
  }

  emergency(patient) {
    return false;
  }

  move(patient, department) {
    return "";
  }

  leave(patient) {
    return false;
  }

  callNext(department) {
    return "";
  }

  waiting(department) {
    return [];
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
