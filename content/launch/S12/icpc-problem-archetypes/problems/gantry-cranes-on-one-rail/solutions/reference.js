const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function addAt(tree, at, amount) {
  for (at++; at < tree.length; at += at & -at) tree[at] += amount;
}

function sumTo(tree, at) {
  let total = 0;
  for (; at > 0; at &= at - 1) total += tree[at];
  return total;
}

function kth(marks, k) {
  const n = marks.length - 1;
  let at = 0;
  let step = 1;
  while (step * 2 <= n) step *= 2;
  for (; step; step >>= 1) {
    if (at + step <= n && marks[at + step] < k) {
      at += step;
      k -= marks[at];
    }
  }
  return at;
}
// commands are [1, i, x] or [2, i, 0] with i from 1.
function railCranes(g, length, positions, commands) {
  const n = positions.length;
  const top = length - (n - 1) * g;
  const tree = new Array(n + 1).fill(0);
  const marks = new Array(n + 1).fill(0);
  const value = positions.map((p, i) => p - i * g);
  const start = new Uint8Array(n).fill(1);
  for (let i = 0; i < n; i++) addAt(marks, i, 1);
  const answers = [];
  for (const [kind, crane, x] of commands) {
    const i = crane - 1;
    if (kind === 2) {
      answers.push(sumTo(tree, i + 1));
      continue;
    }
    const y = Math.min(Math.max(x - i * g, 0), top);
    const old = value[kth(marks, sumTo(marks, i + 1))];
    if (y > old) {
      let a = i;
      let have = old;
      while (true) {
        const rank = sumTo(marks, a + 1);
        const z = rank < sumTo(marks, n) ? kth(marks, rank + 1) : n;
        addAt(tree, a, y - have);
        addAt(tree, z, have - y);
        const stop = z === n || value[z] >= y;
        if (a !== i) {
          start[a] = 0;
          addAt(marks, a, -1);
        }
        if (stop) break;
        a = z;
        have = value[z];
      }
      if (!start[i]) {
        start[i] = 1;
        addAt(marks, i, 1);
      }
      value[i] = y;
    } else if (y < old) {
      let z = i + 1;
      if (z < n && !start[z]) {
        start[z] = 1;
        value[z] = old;
        addAt(marks, z, 1);
      }
      let at = kth(marks, sumTo(marks, i + 1));
      while (at >= 0 && value[at] > y) {
        addAt(tree, at, value[at] - y);
        addAt(tree, z, y - value[at]);
        z = at;
        start[z] = 0;
        addAt(marks, z, -1);
        const rank = sumTo(marks, z);
        at = rank > 0 ? kth(marks, rank) : -1;
      }
      start[z] = 1;
      value[z] = y;
      addAt(marks, z, 1);
    }
  }
  return answers;
}

const [n, q, g, length] = data;
let at = 4 + n;
const commands = [];
for (let k = 0; k < q; k++) {
  if (data[at] === 1) {
    commands.push([1, data[at + 1], data[at + 2]]);
    at += 3;
  } else {
    commands.push([2, data[at + 1], 0]);
    at += 2;
  }
}
console.log(railCranes(g, length, data.slice(4, 4 + n), commands).join("\n"));
