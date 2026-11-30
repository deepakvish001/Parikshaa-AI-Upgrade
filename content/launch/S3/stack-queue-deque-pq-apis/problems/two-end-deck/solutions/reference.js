// JavaScript has no deque. unshift() at the front moves every card, so keep the cards in a
// typed array of n + 2q + 2 slots, starting in the middle: deck[head..tail-1], top first.
// Cards are at most 10^9, so Int32Array holds them exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const deck = new Int32Array(n + 2 * q + 2);
let head = q + 1;
let tail = head;
for (let i = 0; i < n; i++) deck[tail++] = Number(data[2 + i]);
const out = [];
let p = 2 + n;
for (let i = 0; i < q; i++) {
  const cmd = data[p++];
  if (cmd === "top") deck[--head] = Number(data[p++]);
  else if (cmd === "bottom") deck[tail++] = Number(data[p++]);
  else if (head === tail) out.push("NONE");
  else if (cmd === "draw-top") out.push(String(deck[head++]));
  else out.push(String(deck[--tail]));
}
out.push(head === tail ? "EMPTY" : Array.from(deck.subarray(head, tail)).join(" "));
process.stdout.write(out.join("\n") + "\n");
