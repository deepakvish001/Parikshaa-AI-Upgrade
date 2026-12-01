const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((w) => w.length > 0).map(Number);

// nxt and h are 1-based (index 0 unused); nxt[k] === 0 means kite k is the last one.
function higherKiteGaps(head, nxt, h) {
  const n = h.length - 1;
  const kites = [];
  for (let k = head; k !== 0; k = nxt[k]) kites.push(k);
  const gap = new Array(n + 1).fill(0);
  const stack = [];
  for (let pos = 0; pos < n; pos++) {
    const cur = h[kites[pos]];
    while (stack.length > 0 && h[kites[stack[stack.length - 1]]] < cur) {
      const low = stack.pop();
      gap[kites[low]] = pos - low;
    }
    stack.push(pos);
  }
  return gap.slice(1);
}

const n = data[0];
const head = data[1];
const nxt = [0].concat(data.slice(2, 2 + n));
const h = [0].concat(data.slice(2 + n, 2 + 2 * n));
process.stdout.write(higherKiteGaps(head, nxt, h).join(" ") + "\n");
