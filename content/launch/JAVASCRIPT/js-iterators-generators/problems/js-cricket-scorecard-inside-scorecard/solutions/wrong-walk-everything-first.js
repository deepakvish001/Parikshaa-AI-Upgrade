const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function* innings(node) {
  if (!("parts" in node)) {
    const runs = node.runs;
    yield runs;
    return runs;
  }
  let total = 0;
  const inside = [];
  for (const part of node.parts) {
    const gen = innings(part);
    let step = gen.next();
    for (; !step.done; step = gen.next()) inside.push(step.value);
    total += step.value;
  }
  yield* inside;
  yield node.name + " " + total;
  return total;
}

let read = 0;
function ball(value) {
  let seen = false;
  return {
    get runs() {
      if (!seen) {
        seen = true;
        read++;
      }
      return value;
    },
  };
}
const k = Number(data[0]);
const open = [];
let root = null;
for (let i = 1; i < data.length; i++) {
  if (data[i] === ")") {
    open.pop();
    continue;
  }
  const node = data[i] === "(" ? { name: data[++i], parts: [] } : ball(Number(data[i]));
  if (open.length) open[open.length - 1].parts.push(node);
  else root = node;
  if ("parts" in node) open.push(node);
}
const it = innings(root);
const out = [];
for (let i = 0; i < k; i++) {
  const step = it.next();
  if (step.done) {
    out.push("total " + step.value);
    break;
  }
  out.push(step.value + " " + read);
}
console.log(out.join("\n"));
