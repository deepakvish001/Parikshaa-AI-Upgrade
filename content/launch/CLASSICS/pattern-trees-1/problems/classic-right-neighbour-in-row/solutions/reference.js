const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[v] and right[v] are the assistants of v (0 for none). Return nxt of size n + 1.
function neighbours(n, left, right) {
  const nxt = new Int32Array(n + 1);
  let head = 1;
  while (head) {
    let first = 0;
    let last = 0;
    for (let person = head; person; person = nxt[person]) {
      for (const child of [left[person], right[person]]) {
        if (!child) continue;
        if (last) nxt[last] = child;
        else first = child;
        last = child;
      }
    }
    head = first;
  }
  return nxt;
}

const n = data[0];
const left = new Int32Array(n + 1);
const right = new Int32Array(n + 1);
for (let v = 1; v <= n; v++) {
  left[v] = data[2 * v - 1];
  right[v] = data[2 * v];
}
console.log(Array.from(neighbours(n, left, right)).slice(1).join(" "));
