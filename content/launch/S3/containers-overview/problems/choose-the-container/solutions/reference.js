// Values are at most 10^9, so an Int32Array holds them exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
// JavaScript arrays have unshift and shift, but both are O(size). So 1 typed array of 2q + 1
// slots, the sequence in buf[head .. tail), starting empty in the middle.
const buf = new Int32Array(2 * q + 1);
let head = q;
let tail = q;
let pos = 1;
const out = [];
for (let k = 0; k < q; k++) {
  const op = data[pos++];
  if (op === "pf") buf[--head] = Number(data[pos++]);
  else if (op === "pb") buf[tail++] = Number(data[pos++]);
  else if (op === "get") out.push(buf[head + Number(data[pos++]) - 1]);
  else if (op === "of") head++;
  else tail--;
}
process.stdout.write(out.join("\n") + "\n");
