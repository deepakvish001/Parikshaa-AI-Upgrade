const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[i] and right[i] are the children of record i, 0 for none. Return the new values of records 1..n.
function greaterSum(n, key, left, right) {
  const value = new Array(n + 1).fill(0);
  const waiting = [];
  let total = 0;
  let node = 1;
  while (waiting.length > 0 || node !== 0) {
    while (node !== 0) {
      waiting.push(node);
      node = right[node];
    }
    node = waiting.pop();
    total += key[node];
    value[node] = total;
    node = left[node];
  }
  return value.slice(1);
}

const n = data[0];
const key = [0, ...data.slice(1, 1 + n)];
const left = [0];
const right = [0];
for (let i = 0; i < n; i++) {
  left.push(data[1 + n + 2 * i]);
  right.push(data[2 + n + 2 * i]);
}
console.log(greaterSum(n, key, left, right).join(" "));
