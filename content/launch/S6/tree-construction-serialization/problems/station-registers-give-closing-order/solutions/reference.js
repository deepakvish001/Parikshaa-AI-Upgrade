const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the codes in closing order.
function closingOrder(opening, track) {
  const n = opening.length;
  const left = new Int32Array(n + 1);
  const right = new Int32Array(n + 1);
  const stack = [opening[0]];
  let done = 0;
  for (let i = 1; i < n; i++) {
    const code = opening[i];
    let last = 0;
    while (stack.length && stack[stack.length - 1] === track[done]) {
      last = stack.pop();
      done++;
    }
    if (last) right[last] = code;
    else left[stack[stack.length - 1]] = code;
    stack.push(code);
  }
  const order = [];
  const todo = [opening[0]];
  while (todo.length) {
    const at = todo.pop();
    order.push(at);
    if (left[at]) todo.push(left[at]);
    if (right[at]) todo.push(right[at]);
  }
  return order.reverse();
}

const n = data[0];
console.log(closingOrder(data.slice(1, n + 1), data.slice(n + 1)).join(" "));
