const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// aim and step are 0-indexed, questions is a list of [l, r] with days from 1. Return the answers.
function totalWages(aim, step, questions) {
  const n = aim.length;
  const size = n + 1;
  let high = 1;
  while (high * 2 <= size) high *= 2;
  const now = new Float64Array(size + 1);
  const past = new Float64Array(size + 1);
  const diff = new Float64Array(n + 3);
  const link = Int32Array.from({ length: n + 3 }, (_, i) => i);
  const change = (i, d, day) => {
    diff[i] += d;
    for (; i <= size; i += i & -i) {
      now[i] += d;
      past[i] += d * day;
    }
  };
  // the last recruit with courage of at least limit, and that courage
  const lastAtLeast = (limit, day) => {
    let at = 0;
    let have = 0;
    for (let jump = high; jump > 0; jump >>= 1) {
      const p = at + jump;
      if (p <= day && have + now[p] >= limit) {
        at = p;
        have += now[p];
      }
    }
    return [at, have];
  };
  const wages = (i, day) => {
    let value = 0;
    let old = 0;
    for (; i > 0; i -= i & -i) {
      value += now[i];
      old += past[i];
    }
    return value * (day + 1) - old;
  };
  const leaving = Array.from({ length: n + 1 }, () => []);
  questions.forEach(([l, r], j) => leaving[r].push([l, j]));
  const answer = new Array(questions.length);
  for (let day = 1; day <= n; day++) {
    const a = aim[day - 1];
    const s = step[day - 1];
    let [front, have] = lastAtLeast(a + s + 1, day);
    let middle = day;
    let next = 0;
    if (a - s > 0) {
      const [at, seen] = lastAtLeast(a - s, day);
      middle = at;
      if (middle < day) next = seen + diff[middle + 1];
    }
    if (front > 0) {
      change(1, -s, day);
      have -= s;
    }
    if (middle > front) {
      change(front + 1, a - have - diff[front + 1], day);
      let i = front + 2;
      for (;;) {
        while (link[i] !== i) {
          link[i] = link[link[i]];
          i = link[i];
        }
        if (i > middle) break;
        if (diff[i] !== 0) change(i, -diff[i], day);
        link[i] = i + 1;
      }
      if (middle < day) {
        change(middle + 1, next + s - a - diff[middle + 1], day);
        change(day + 1, -s, day);
      } else {
        change(day + 1, -a, day);
      }
    } else {
      change(front + 1, front > 0 ? 2 * s : s, day);
      change(day + 1, -s, day);
    }
    for (const [l, j] of leaving[day]) answer[j] = wages(l, day);
  }
  return answer;
}

const [n, q] = data;
const at = 2 + 2 * n;
const questions = [];
for (let j = 0; j < q; j++) questions.push([data[at + 2 * j], data[at + 2 * j + 1]]);
console.log(totalWages(data.slice(2, 2 + n), data.slice(2 + n, at), questions).join("\n"));
