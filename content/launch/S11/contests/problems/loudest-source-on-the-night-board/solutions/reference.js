const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// b[i], m[i] for i = 1..n. Return the entries as [source, first minute].
function nightBoard(n, T, b, m) {
  const order = [];
  for (let i = 1; i <= n; i++) order.push(i);
  order.sort((x, y) => m[x] - m[y] || b[y] - b[x] || x - y);
  const stack = [];
  let last = null;
  for (const i of order) {
    if (m[i] === last) continue;
    last = m[i];
    let start = 0;
    while (stack.length) {
      const [j, since] = stack[stack.length - 1];
      const need = b[j] - b[i] + (i > j ? 1 : 0);
      const first = Math.max(0, Math.ceil(need / (m[i] - m[j])));
      if (first > since) {
        start = first;
        break;
      }
      stack.pop();
    }
    if (start <= T) stack.push([i, start]);
  }
  return stack;
}

const n = data[0];
const b = [0];
const m = [0];
for (let i = 0; i < n; i++) {
  b.push(data[2 + 2 * i]);
  m.push(data[3 + 2 * i]);
}
const board = nightBoard(n, data[1], b, m);
console.log([board.length, ...board.map((e) => e.join(" "))].join("\n"));
