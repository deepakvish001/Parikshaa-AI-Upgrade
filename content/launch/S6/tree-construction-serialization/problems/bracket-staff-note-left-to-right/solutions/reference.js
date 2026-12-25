const data = require("fs").readFileSync(0, "utf8").trim();

// Return the badge numbers in roll call order.
function noteOrder(note) {
  const order = [];
  const stack = [];
  const size = note.length;
  let i = 0;
  while (i < size) {
    const c = note[i];
    if (c >= "0" && c <= "9") {
      let v = 0;
      while (i < size && note[i] >= "0" && note[i] <= "9") v = v * 10 + Number(note[i++]);
      stack.push([v, 0]);
      continue;
    }
    if (c === "(" && note[i + 1] === ")") {
      order.push(stack[stack.length - 1][0]);
      stack[stack.length - 1][1] = 1;
      i += 2;
      continue;
    }
    if (c === ")") {
      const [value, groups] = stack.pop();
      if (groups === 0) order.push(value);
      const above = stack[stack.length - 1];
      if (++above[1] === 1) order.push(above[0]);
    }
    i++;
  }
  if (stack[0][1] === 0) order.push(stack[0][0]);
  return order;
}

console.log(noteOrder(data).join(" "));
