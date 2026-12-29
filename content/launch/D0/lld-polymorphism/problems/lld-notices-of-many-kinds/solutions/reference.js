class Notice {
  text() {
    throw new Error("write text in your class");
  }
}

class LostNotice extends Notice {
  #item;
  #room;
  constructor(item, room) {
    super();
    this.#item = item;
    this.#room = room;
  }
  text() {
    return `lost ${this.#item}, ask in room ${this.#room}`;
  }
}

class MatchNotice extends Notice {
  #home;
  #away;
  #hour;
  constructor(home, away, hour) {
    super();
    this.#home = home;
    this.#away = away;
    this.#hour = hour;
  }
  text() {
    return `match ${this.#home} vs ${this.#away} at ${this.#hour}`;
  }
}

class NoticeBoard {
  #notices = [];
  pin(notice) {
    this.#notices.push(notice);
  }
  announce() {
    return this.#notices.map((notice) => notice.text());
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
