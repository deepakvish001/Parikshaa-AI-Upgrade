const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays are indexed by bin, 1..n; bin 1 is the top. Return the sum modulo 1000000007.
function codeTotal(n, digit, left, right) {
  const mod = 1000000007;
  let total = 0;
  const todo = [1];
  const before = new Array(n + 1).fill(0);
  while (todo.length) {
    const node = todo.pop();
    const value = (before[node] * 10 + digit[node]) % mod;
    if (!left[node] && !right[node]) total = (total + value) % mod;
    for (const child of [right[node], left[node]]) {
      if (child) {
        before[child] = value;
        todo.push(child);
      }
    }
  }
  return total;
}

const n = data[0];
const digit = [0, ...data.slice(1, n + 1)];
const left = [0];
const right = [0];
for (let i = 0; i < n; i++) {
  left.push(data[n + 1 + 2 * i]);
  right.push(data[n + 2 + 2 * i]);
}
console.log(String(codeTotal(n, digit, left, right)));
