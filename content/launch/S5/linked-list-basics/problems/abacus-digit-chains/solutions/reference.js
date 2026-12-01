const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// All digit nodes live in one array pool: node k holds the digit val[k] and the link nxt[k] (-1 = none).
const val = new Int32Array(1 << 19);
const nxt = new Int32Array(1 << 19);
let used = 0;

function newNode(d) {
  val[used] = d;
  nxt[used] = -1;
  return used++;
}

// Build a list from len digits starting at data[from] (units digit first) and return its head.
function buildList(from, len) {
  const dummy = newNode(0);
  let tail = dummy;
  for (let i = 0; i < len; i++) {
    const k = newNode(data[from + i]);
    nxt[tail] = k;
    tail = k;
  }
  return nxt[dummy];
}

// a and b are the heads of two digit lists, units digit first. Returns the head of a new
// list with the digits of the sum, units digit first.
function addLists(a, b) {
  const dummy = newNode(0);
  let tail = dummy;
  let carry = 0;
  while (a !== -1 || b !== -1) {
    let s = carry;
    if (a !== -1) {
      s += val[a];
      a = nxt[a];
    }
    if (b !== -1) {
      s += val[b];
      b = nxt[b];
    }
    carry = Math.floor(s / 10);
    const k = newNode(s % 10);
    nxt[tail] = k;
    tail = k;
  }
  if (carry > 0) {
    const k = newNode(carry);
    nxt[tail] = k;
    tail = k;
  }
  return nxt[dummy];
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const la = data[p++], lb = data[p++];
  used = 0;
  const a = buildList(p, la);
  p += la;
  const b = buildList(p, lb);
  p += lb;
  const head = addLists(a, b);
  const digits = [];
  for (let k = head; k !== -1; k = nxt[k]) digits.push(val[k]);
  out.push(digits.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
