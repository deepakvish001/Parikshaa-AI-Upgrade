const lines = require("fs").readFileSync(0, "utf8").split("\n");

class NoticeBoard {
  constructor() {
    this.events = new Map();
  }
  list(event) {
    if (!this.events.has(event)) this.events.set(event, new Map());
    return this.events.get(event);
  }
  add(event, fn, one) {
    const list = this.list(event);
    if (list.has(fn)) return false;
    list.set(fn, { one });
    return true;
  }
  on(event, fn) {
    return this.add(event, fn, false);
  }
  once(event, fn) {
    return this.add(event, fn, true);
  }
  off(event, fn) {
    return this.list(event).delete(fn);
  }
  emit(event, word) {
    const list = this.list(event);
    const turn = [...list];
    let called = 0;
    for (const [fn, record] of turn) {
      if (list.get(fn) !== record) continue;
      fn(word);
      if (record.one) list.delete(fn);
      called++;
    }
    return called;
  }
}

const [s, q] = lines[0].split(" ").map(Number);
const out = [];
const scripts = [];
for (let i = 1; i <= s; i++) {
  const p = lines[i].split(" ");
  const actions = [];
  for (let j = 0; j < Number(p[0]); j++) actions.push({ op: p[1 + 3 * j], e: Number(p[2 + 3 * j]), x: p[3 + 3 * j] });
  scripts.push(actions);
}
const boards = [1, 2].map((b) => {
  const board = new NoticeBoard();
  const students = [];
  scripts.forEach((actions, i) => {
    const used = new Set();
    students.push((word) => {
      out.push(`${b} ${i + 1} ${word}`);
      actions.forEach((a, j) => {
        if (a.op !== "emit") board[a.op](a.e, students[Number(a.x) - 1]);
        else if (!used.has(j)) {
          used.add(j);
          board.emit(a.e, a.x);
        }
      });
    });
  });
  return { board, students };
});
for (let i = 0; i < q; i++) {
  const [op, b, e, x] = lines[1 + s + i].split(" ");
  const { board, students } = boards[Number(b) - 1];
  if (op === "emit") {
    const c = board.emit(Number(e), x);
    out.push(`done ${c}`);
  } else {
    out.push(board[op](Number(e), students[Number(x) - 1]) ? "yes" : "no");
  }
}
console.log(out.join("\n"));
