// JavaScript has no TreeMap. cnt (a Map) holds the number of tickets per price, and keys is a
// sorted array of the prices that have at least 1 ticket; a binary search finds the smallest
// price > x. A price is spliced into keys with its 1st ticket and out with its last.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const cnt = new Map();
const keys = [];
// Position of the first key > x.
function firstAbove(x) {
  let lo = 0;
  let hi = keys.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (keys[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const op = data[pos];
  const x = Number(data[pos + 1]);
  pos += 2;
  const c = cnt.get(x) || 0;
  if (op === "add") {
    if (c === 0) keys.splice(firstAbove(x), 0, x);
    cnt.set(x, c + 1);
  } else if (op === "sell") {
    if (c === 0) out.push("NO");
    else {
      if (c === 1) {
        cnt.delete(x);
        keys.splice(firstAbove(x) - 1, 1);
      } else cnt.set(x, c - 1);
      out.push("YES");
    }
  } else if (op === "count") {
    out.push(String(c));
  } else {
    const i = firstAbove(x);
    out.push(i < keys.length ? String(keys[i]) : "NONE");
  }
}
process.stdout.write(out.join("\n") + "\n");
