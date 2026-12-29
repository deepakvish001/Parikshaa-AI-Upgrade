class Period {
  constructor(subject, start, end) {
    this.subject = subject;
    this.start = start;
    this.end = end;
  }
}

class Timetable {
  constructor(periods) {} // TODO
  at(minute) {
    return "";
  }

  busy() {
    return 0;
  }

  periods() {
    return [];
  }
}

// ---- The program around your classes. ----
const text = (periods) => periods.map((p) => `${p.subject}:${p.start}-${p.end}`).join(" ") || "-";
const setTimes = (periods, i, start, end) => {
  if (i <= periods.length) Object.assign(periods[i - 1], { start, end });
};

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const draft = [];
let table = new Timetable([]);
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "put") draft.push(new Period(a[0], Number(a[1]), Number(a[2])));
  else if (name === "edit") setTimes(draft, ...a.map(Number));
  else if (name === "smudge") setTimes(table.periods(), ...a.map(Number));
  else if (name === "drop") draft.splice(Number(a[0]) - 1, 1);
  else if (name === "build") {
    try {
      table = new Timetable(draft);
      out.push("ok");
    } catch (error) {
      out.push("error");
    }
  } else if (name === "at") out.push(table.at(Number(a[0])));
  else if (name === "busy") out.push(table.busy());
  else out.push(text(name === "draft" ? draft : table.periods()));
}

console.log(out.join("\n"));
