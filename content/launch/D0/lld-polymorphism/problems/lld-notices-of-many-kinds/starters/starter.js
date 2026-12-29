class Notice {
  text() {
    throw new Error("write text in your class");
  }
}

class LostNotice extends Notice {
  constructor(item, room) {
    super(); // TODO
  }

  text() {
    return "";
  }
}

class MatchNotice extends Notice {
  constructor(home, away, hour) {
    super();
  }

  text() {
    return "";
  }
}

class NoticeBoard {
  pin(notice) {}
  announce() {
    return [];
  }
}

// ---- The program around your classes. ----
let today = 0;

class ExamNotice extends Notice {
  constructor(subject, days) {
    super();
    this.subject = subject;
    this.on = today + days;
  }

  text() {
    const left = this.on - today;
    return `exam ${this.subject} ${left > 0 ? `in ${left} days` : "is over"}`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const boards = { 1: new NoticeBoard(), 2: new NoticeBoard() };
for (const row of rows.slice(1)) {
  const [name, board, a, b, c] = row.trim().split(" ");
  if (name === "day") today++;
  else if (name === "lost") boards[board].pin(new LostNotice(a, Number(b)));
  else if (name === "match") boards[board].pin(new MatchNotice(a, b, Number(c)));
  else if (name === "exam") boards[board].pin(new ExamNotice(a, Number(b)));
  else out.push(boards[board].announce().join("\n") || "-");
}

console.log(out.join("\n"));
