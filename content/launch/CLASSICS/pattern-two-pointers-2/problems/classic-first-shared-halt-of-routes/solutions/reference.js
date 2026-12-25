const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Halt where the walk from head enters its circle, or 0 if the road ends.
function entryHalt(nxt, head) {
  let slow = head;
  let fast = head;
  while (true) {
    if (fast === 0 || nxt[fast] === 0) return 0;
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
    if (fast !== 0 && slow === fast) break;
  }
  slow = head;
  while (slow !== fast) {
    slow = nxt[slow];
    fast = nxt[fast];
  }
  return slow;
}

function stepsTo(nxt, head, stop) {
  let steps = 0;
  while (head !== stop) {
    head = nxt[head];
    steps++;
  }
  return steps;
}
// nxt[h] is the halt after h, 0 if the road ends. nxt[0] is unused.
function firstShared(nxt, a, b) {
  const inA = entryHalt(nxt, a);
  const inB = entryHalt(nxt, b);
  if ((inA === 0) !== (inB === 0)) return 0;
  if (inA !== inB) {
    let at = nxt[inA];
    while (at !== inA && at !== inB) at = nxt[at];
    return at === inB ? inA : 0;
  }
  let extra = stepsTo(nxt, a, inA) - stepsTo(nxt, b, inB);
  let x = a;
  let y = b;
  while (extra > 0) {
    x = nxt[x];
    extra--;
  }
  while (extra < 0) {
    y = nxt[y];
    extra++;
  }
  while (x !== y) {
    x = nxt[x];
    y = nxt[y];
  }
  return x;
}

let pos = 1;
const out = [];
for (let c = 0; c < data[0]; c++) {
  const n = data[pos];
  const nxt = [0, ...data.slice(pos + 3, pos + 3 + n)];
  out.push(firstShared(nxt, data[pos + 1], data[pos + 2]));
  pos += 3 + n;
}
console.log(out.join("\n"));
