// A JavaScript array is a stack: push puts a letter on the top, pop takes the top letter off.
// pop() on an empty array returns undefined instead of failing, but we still check the length
// so the intent is clear.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const text = [];
const out = [];
let p = 1;
for (let i = 0; i < q; i++) {
  const cmd = data[p++];
  if (cmd === "type") {
    text.push(data[p++]);
  } else if (cmd === "undo") {
    if (text.length > 0) text.pop();
  } else {
    out.push(text.length > 0 ? text.join("") : "EMPTY");
  }
}
process.stdout.write(out.join("\n") + "\n");
