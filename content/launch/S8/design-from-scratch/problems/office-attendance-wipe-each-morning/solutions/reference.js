const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class AttendanceSheet {
  constructor() {
    this.day = 1;
    this.here = 0;
    this.rows = new Map();
  }

  punch(id, minute) {
    let row = this.rows.get(id);
    if (!row || row[0] !== this.day) {
      row = [this.day, minute];
      this.rows.set(id, row);
      this.here++;
    }
    return row[1];
  }

  when(id) {
    const row = this.rows.get(id);
    return row && row[0] === this.day ? row[1] : -1;
  }

  present() {
    return this.here;
  }

  newDay() {
    this.day++;
    this.here = 0;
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
