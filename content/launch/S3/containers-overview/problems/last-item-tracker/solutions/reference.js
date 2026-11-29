// A JS array is a list: push adds at the end, pop removes from the end, a[a.length - 1] reads it.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const items = [];
const out = [];
let pos = 1;
for (let i = 0; i < q; i++) {
  const op = data[pos++];
  if (op === "add") items.push(Number(data[pos++]));
  else if (op === "undo") items.pop();
  else out.push(items.length ? String(items[items.length - 1]) : "EMPTY");
}
process.stdout.write(out.join("\n") + "\n");
