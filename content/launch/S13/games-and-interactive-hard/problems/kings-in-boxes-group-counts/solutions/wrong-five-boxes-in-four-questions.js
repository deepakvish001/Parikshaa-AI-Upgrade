const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const hidden = data[1];
let asked = 0;

function ask(group) {
  if (++asked > 256) {
    console.log("Too many questions");
    process.exit(0);
  }
  let kings = 0;
  for (const box of new Set(group)) if (hidden[box - 1] === "1") kings++;
  return kings;
}

// the kings of a plan with replies.length questions, as a list of 0 and 1
function decode(replies) {
  if (replies.length === 1) return replies;
  const half = replies.length / 2, second = replies[1];
  const x = [0], y = [second], extra = [];
  let extras = 0;
  for (let i = 1; i < half; i++) {
    const rest = replies[2 * i] + replies[2 * i + 1] - second;
    extra.push(rest % 2);
    extras += rest % 2;
    x.push(rest >> 1);
    y.push(replies[2 * i] - (rest >> 1) - (rest % 2));
  }
  x[0] = replies[0] - second - extras;
  return [...decode(x), ...decode(y), ...extra];
}

// Return a string of n characters, 1 for a king. Call ask(list of box numbers) at most 256 times.
function findKings(n) {
  let found = "";
  for (let from = 0; from < n; from += 5) {
    const groups = [[1, 2, 3, 4, 5], [3, 4], [2, 4, 5], [2, 3]];
    const replies = groups.map((g) => ask(g.map((b) => b + from).filter((b) => b <= n)));
    found += decode(replies).join("");
  }
  if (n > 0) return found.slice(0, n);
  let plan = [[1]], size = 1;
  while (size < n) {
    const bigger = [], rows = plan.length;
    plan.forEach((row, i) => {
      const shifted = row.map((b) => b + size);
      if (i === 0) {
        bigger.push(Array.from({ length: 2 * size + rows - 1 }, (_, b) => b + 1), shifted);
        return;
      }
      const inside = new Set(row), other = [...row];
      for (let b = 1; b <= size; b++) if (!inside.has(b)) other.push(b + size);
      bigger.push([...row, ...shifted, 2 * size + i], other);
    });
    size = 2 * size + rows - 1;
    plan = bigger;
  }
  const replies = plan.map((row) => ask(row.filter((box) => box <= n)));
  return decode(replies).slice(0, n).join("");
}

console.log(findKings(Number(data[0])));
