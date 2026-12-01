const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

function splitIntoBuses(head, k) {
  // Count the yatris once.
  let n = 0;
  for (let p = head; p !== null; p = p.next) n++;
  const base = Math.floor(n / k), extra = n % k;
  const parts = [];
  let cur = head;
  for (let b = 0; b < k; b++) {
    const size = base + (b < extra ? 1 : 0);
    if (size === 0) {
      parts.push(null); // an empty bus: the chain has run out
      continue;
    }
    parts.push(cur);
    for (let step = 0; step < size - 1; step++) cur = cur.next;
    const nxt = cur.next; // save the rest before cutting
    cur.next = null;
    cur = nxt;
  }
  return parts;
}

const n = Number(data[0]), k = Number(data[1]);
let head = null, tail = null;
for (let i = 0; i < n; i++) {
  const node = { val: Number(data[2 + i]), next: null };
  if (head === null) head = node;
  else tail.next = node;
  tail = node;
}
const out = [];
for (const part of splitIntoBuses(head, k)) {
  const vals = [];
  for (let p = part; p !== null; p = p.next) vals.push(p.val);
  out.push([vals.length, ...vals].join(" "));
}
process.stdout.write(out.join("\n") + "\n");
