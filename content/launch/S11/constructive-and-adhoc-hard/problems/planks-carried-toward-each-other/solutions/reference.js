const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [moves, list of [p, q, h]], or null if the counts e cannot be reached from c.
function carryPlanks(c, e) {
  const have = [];
  const want = [];
  c.forEach((count, i) => {
    for (let k = 0; k < count; k++) have.push(i + 1);
  });
  e.forEach((count, i) => {
    for (let k = 0; k < count; k++) want.push(i + 1);
  });
  if (have.length !== want.length) return null;
  let running = 0;
  for (let i = 0; i < have.length; i++) {
    running += want[i] - have[i];
    if (running < 0) return null;
  }
  if (running !== 0) return null;
  const waiting = [];
  let head = 0;
  let moves = 0;
  const plan = [];
  for (let i = 0; i < have.length; i++) {
    let pos = have[i];
    const goal = want[i];
    if (goal > pos) waiting.push([pos, goal - pos]);
    let need = pos - goal;
    while (need > 0) {
      const first = waiting[head];
      const h = Math.min(need, first[1]);
      plan.push([first[0], pos, h]);
      moves += h;
      pos -= h;
      need -= h;
      first[0] += h;
      first[1] -= h;
      if (first[1] === 0) head++;
    }
  }
  return [moves, plan];
}

const out = [];
let at = 1;
for (let q = 0; q < data[0]; q++) {
  const n = data[at];
  const answer = carryPlanks(data.slice(at + 1, at + 1 + n), data.slice(at + 1 + n, at + 1 + 2 * n));
  at += 1 + 2 * n;
  if (answer === null) {
    out.push("-1");
    continue;
  }
  out.push(`${answer[0]} ${answer[1].length}`);
  for (const line of answer[1]) out.push(line.join(" "));
}
console.log(out.join("\n"));
