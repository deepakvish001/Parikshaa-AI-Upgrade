const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[i] and right[i] are the juniors of student i, 0 for none. Return true or false.
function isComplete(n, left, right) {
  const order = [1];
  let gap = false;
  for (let i = 0; i < order.length; i++) {
    for (const child of [left[order[i]], right[order[i]]]) {
      if (child === 0) gap = true;
      else if (gap) return false;
      else order.push(child);
    }
  }
  return true;
}

const n = data[0];
const left = new Array(n + 1).fill(0);
const right = new Array(n + 1).fill(0);
for (let i = 1; i <= n; i++) {
  left[i] = data[2 * i - 1];
  right[i] = data[2 * i];
}
console.log(isComplete(n, left, right) ? "YES" : "NO");
