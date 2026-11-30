// JavaScript has no priority queue, so this is a binary heap of tasks in an array.
// first(a, b) is true when a must be served before b; h[0] is the next task. Priorities up to
// 2 * 10^9 in size are exact as plain numbers, and names compare with < in dictionary order.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const h = [];
function first(a, b) {
  if (a.p !== b.p) return a.p > b.p;
  if (a.time !== b.time) return a.time < b.time;
  return a.name < b.name;
}
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  if (data[pos] === "add") {
    h.push({ name: data[pos + 1], p: Number(data[pos + 2]), time: Number(data[pos + 3]) });
    pos += 4;
    let i = h.length - 1;
    while (i > 0) {
      const par = (i - 1) >> 1;
      if (!first(h[i], h[par])) break;
      [h[i], h[par]] = [h[par], h[i]];
      i = par;
    }
  } else {
    pos += 1;
    if (h.length === 0) {
      out.push("IDLE");
      continue;
    }
    out.push(h[0].name);
    const last = h.pop();
    if (h.length > 0) {
      h[0] = last;
      let i = 0;
      for (;;) {
        let b = i;
        const l = 2 * i + 1;
        const r = l + 1;
        if (l < h.length && first(h[l], h[b])) b = l;
        if (r < h.length && first(h[r], h[b])) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
  }
}
process.stdout.write(out.join("\n") + "\n");
