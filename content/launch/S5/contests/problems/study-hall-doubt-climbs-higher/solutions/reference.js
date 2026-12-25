const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// m[0..n-1] are the marks of seats 1..n. Return an array of n seat numbers.
function doubtSolvers(n, m) {
  const left = new Int32Array(n).fill(-1);
  const right = new Int32Array(n).fill(-1);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && m[stack[stack.length - 1]] <= m[i]) stack.pop();
    if (stack.length) left[i] = stack[stack.length - 1];
    stack.push(i);
  }
  stack.length = 0;
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && m[stack[stack.length - 1]] <= m[i]) stack.pop();
    if (stack.length) right[i] = stack[stack.length - 1];
    stack.push(i);
  }
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => m[y] - m[x]);
  const solver = new Array(n).fill(0);
  for (const i of order) {
    const a = left[i];
    const b = right[i];
    let asked = a;
    if (a < 0 || (b >= 0 && (b - i < i - a || (b - i === i - a && m[b] > m[a])))) asked = b;
    solver[i] = asked < 0 ? i + 1 : solver[asked];
  }
  return solver;
}

const n = data[0];
console.log(doubtSolvers(n, data.slice(1)).join(" "));
