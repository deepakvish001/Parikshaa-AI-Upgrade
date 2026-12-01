const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// tm[i] is the time of packet i, nxt[i] the next packet on its route (0 = none).
// Index nxt.length - 1 is a spare slot: a dummy packet in front of the merged route.
function mergeRoutes(tm, nxt, a, b) {
  const dummy = nxt.length - 1;
  let tail = dummy;
  while (a !== 0 && b !== 0) {
    if (tm[a] <= tm[b]) {
      nxt[tail] = a;
      tail = a;
      a = nxt[a];
    } else {
      nxt[tail] = b;
      tail = b;
      b = nxt[b];
    }
  }
  nxt[tail] = a !== 0 ? a : b;
  return nxt[dummy];
}

const n = data[0], a = data[1], b = data[2];
const tm = new Int32Array(n + 2), nxt = new Int32Array(n + 2);
for (let i = 1; i <= n; i++) {
  tm[i] = data[2 + i];
  nxt[i] = data[2 + n + i];
}
const head = mergeRoutes(tm, nxt, a, b);
const out = [];
for (let cur = head; cur !== 0; cur = nxt[cur]) out.push(cur);
process.stdout.write(out.join(" ") + "\n");
