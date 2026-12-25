const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pre is the register. Return the closing list, or [] when no search tree gives the register.
function rebuildShelf(n, pre) {
  const left = new Int32Array(n).fill(-1);
  const right = new Int32Array(n).fill(-1);
  const stack = [0];
  let low = 0;
  for (let i = 1; i < n; i++) {
    const code = pre[i];
    if (code < low) return [];
    let parent = -1;
    while (stack.length && pre[stack[stack.length - 1]] < code) parent = stack.pop();
    if (parent < 0) {
      left[stack[stack.length - 1]] = i;
    } else {
      right[parent] = i;
      low = pre[parent];
    }
    stack.push(i);
  }
  const closing = [];
  const todo = [0];
  while (todo.length) {
    const i = todo.pop();
    closing.push(pre[i]);
    if (left[i] >= 0) todo.push(left[i]);
    if (right[i] >= 0) todo.push(right[i]);
  }
  return closing.reverse();
}

const n = data[0];
const pre = data.slice(1);
const closing = rebuildShelf(n, pre);
console.log(closing.length ? closing.join(" ") : "-1");
