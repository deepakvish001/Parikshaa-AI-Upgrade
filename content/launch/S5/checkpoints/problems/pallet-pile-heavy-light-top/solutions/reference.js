const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// A min-heap of numbers. A key is weight * 100000 + arrival number; the heavy heap stores its negative.
function heapPush(h, key) {
  let i = h.length;
  h.push(key);
  while (i > 0 && h[(i - 1) >> 1] > key) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = key;
}

function heapPop(h) {
  const last = h.pop();
  if (!h.length) return;
  let i = 0;
  for (;;) {
    let c = 2 * i + 1;
    if (c >= h.length) break;
    if (c + 1 < h.length && h[c + 1] < h[c]) c++;
    if (h[c] >= last) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
}

// ops is a list of ["put", w], ["top"], ["heavy"], ["light"]. Return the reports.
function palletPile(ops) {
  const weight = [];
  const gone = [];
  const stack = [];
  const big = [];
  const small = [];
  const out = [];
  for (const [word, w] of ops) {
    if (word === "put") {
      const key = w * 100000 + weight.length;
      stack.push(weight.length);
      weight.push(w);
      heapPush(big, -key);
      heapPush(small, key);
      continue;
    }
    while (stack.length && gone[stack[stack.length - 1]]) stack.pop();
    if (!stack.length) {
      out.push(-1);
      continue;
    }
    let i;
    if (word === "top") {
      i = stack.pop();
    } else {
      const heap = word === "heavy" ? big : small;
      while (gone[Math.abs(heap[0]) % 100000]) heapPop(heap);
      i = Math.abs(heap[0]) % 100000;
      heapPop(heap);
    }
    gone[i] = true;
    out.push(weight[i]);
  }
  return out;
}

const ops = [];
let at = 1;
for (let k = 0; k < Number(data[0]); k++) {
  if (data[at] === "put") {
    ops.push(["put", Number(data[at + 1])]);
    at += 2;
  } else {
    ops.push([data[at]]);
    at += 1;
  }
}
console.log(palletPile(ops).join(" "));
