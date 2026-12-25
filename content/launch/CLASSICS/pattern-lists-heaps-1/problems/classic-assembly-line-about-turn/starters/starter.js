const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// prv[i] and nxt[i] are the links of node i, 0 means none. Return the new front.
function reverseList(head, prv, nxt) {
  // TODO: your code here
  return head;
}

const n = data[0];
const roll = [0, ...data.slice(1, n + 1)];
const prv = new Int32Array(n + 1);
const nxt = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) {
  prv[i] = i - 1;
  nxt[i] = i < n ? i + 1 : 0;
}
function walk(at, links) {
  const seen = [];
  while (at !== 0 && seen.length < n) {
    seen.push(roll[at]);
    at = links[at];
  }
  console.log(seen.join(" "));
}
const head = reverseList(1, prv, nxt);
walk(head, nxt);
walk(1, prv);
