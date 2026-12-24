const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class AttendanceSheet {
  constructor() {
    this.day = 1;
    this.here = 0;
    this.rows = new Map();
  }

  punch(id, minute) {
    return -1;
  }

  when(id) {
    return -1;
  }

  present() {
    return 0;
  }

  newDay() {
    // TODO: your code here
  }
}

const sheet = new AttendanceSheet();
const out = [];
let at = 1;
for (let i = 0; i < Number(data[0]); i++) {
  const op = data[at++];
  if (op === "punch") {
    const id = Number(data[at++]);
    out.push(sheet.punch(id, Number(data[at++])));
  } else if (op === "when") out.push(sheet.when(Number(data[at++])));
  else if (op === "present") out.push(sheet.present());
  else sheet.newDay();
}
console.log(out.join("\n"));
