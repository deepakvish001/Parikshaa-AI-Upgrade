const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Write the class NoticeBoard here.
class NoticeBoard {
  on(event, fn) {}
  once(event, fn) {}
  off(event, fn) {}
  emit(event, word) {}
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
