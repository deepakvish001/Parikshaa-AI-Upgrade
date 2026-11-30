// JavaScript has no deque: unshift() and shift() move every element. Keep the parcels in a typed
// array of n + 2q + 2 slots, starting in the middle: a[head..tail-1] is the line. flip === 0: a[head]
// is the front; flip === 1: a[tail - 1] is. Ids are at most 10^9, so Int32Array holds them exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const a = new Int32Array(n + 2 * q + 2);
let head = q + 1;
let tail = head;
for (let i = 0; i < n; i++) a[tail++] = Number(data[2 + i]);
const out = [];
let flip = 0;
let p = 2 + n;
for (let i = 0; i < q; i++) {
  const cmd = data[p++];
  if (cmd === "in" || cmd === "urgent") {
    const x = Number(data[p++]);
    if ((cmd === "in") === (flip === 0)) a[tail++] = x;
    else a[--head] = x;
  } else if (cmd === "turn") flip = 1 - flip;
  else if (head === tail) out.push("EMPTY");
  else if ((cmd === "ship") === (flip === 0)) out.push(String(a[head++]));
  else out.push(String(a[--tail]));
}
if (head === tail) out.push("EMPTY");
else {
  const rest = Array.from(a.subarray(head, tail));
  if (flip === 1) rest.reverse();
  out.push(rest.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
