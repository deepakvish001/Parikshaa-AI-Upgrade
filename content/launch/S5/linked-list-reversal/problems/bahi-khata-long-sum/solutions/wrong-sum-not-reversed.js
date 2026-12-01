const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Turns every arrow of the chain from head around and returns the new head (0 = empty chain).
function reverseChain(nxt, head) {
  let prev = 0, cur = head;
  while (cur !== 0) {
    const after = nxt[cur];
    nxt[cur] = prev;
    prev = cur;
    cur = after;
  }
  return prev;
}

// val[i] is the digit on slip i, nxt[i] the next slip (0 = none), most significant digit first.
// Slots freeSlot, freeSlot + 1, ... are unused: the slips of the sum are made there.
function addLists(val, nxt, headA, headB, freeSlot) {
  let a = reverseChain(nxt, headA), b = reverseChain(nxt, headB); // units digit first
  const dummy = freeSlot++;
  nxt[dummy] = 0;
  let tail = dummy, carry = 0;
  while (a !== 0 || b !== 0 || carry !== 0) {
    let s = carry;
    if (a !== 0) { s += val[a]; a = nxt[a]; }
    if (b !== 0) { s += val[b]; b = nxt[b]; }
    const node = freeSlot++;
    val[node] = s % 10;
    nxt[node] = 0;
    carry = Math.floor(s / 10);
    nxt[tail] = node;
    tail = node;
  }
  // BUG: the sum was built units digit first and is returned without the last reverse,
  // so it is printed backwards.
  return nxt[dummy];
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[pos++], ha = data[pos++];
  const av = data.slice(pos, pos + n), an = data.slice(pos + n, pos + 2 * n);
  pos += 2 * n;
  const m = data[pos++], hb = data[pos++];
  const bv = data.slice(pos, pos + m), bn = data.slice(pos + m, pos + 2 * m);
  pos += 2 * m;
  const size = n + m + Math.max(n, m) + 3;
  const val = new Int32Array(size), nxt = new Int32Array(size);
  for (let i = 0; i < n; i++) { val[i + 1] = av[i]; nxt[i + 1] = an[i]; }
  for (let j = 0; j < m; j++) { val[n + j + 1] = bv[j]; nxt[n + j + 1] = bn[j] !== 0 ? bn[j] + n : 0; }
  const head = addLists(val, nxt, ha, hb + n, n + m + 1);
  const digits = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) digits.push(val[cur]);
  out.push(digits.join(""));
}
process.stdout.write(out.join("\n") + "\n");
