const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse the k cards that begin at start. The old start, now last of the run, is joined to the card
// that followed the run, so the chain stays whole. Returns the new first card of the run.
function reverseRun(nxt, start, k) {
  let prev = 0, cur = start;
  for (let step = 0; step < k; step++) {
    const after = nxt[cur];
    nxt[cur] = prev;
    prev = cur;
    cur = after;
  }
  nxt[start] = cur;
  return prev;
}

// First offset t whose letter differs from the letter at offset length - 1 - t, or -1.
// The back half is reversed to walk it forwards, and reversed again before returning.
function firstMismatch(nxt, ch, start, length) {
  const half = Math.floor(length / 2);
  if (half === 0) return -1;
  let pre = start;
  for (let step = 0; step < length - half - 1; step++) pre = nxt[pre];
  const back = reverseRun(nxt, nxt[pre], half);
  let res = -1, p = start, q = back;
  for (let t = 0; t < half; t++) {
    if (ch[p] !== ch[q]) {
      res = t;
      break;
    }
    p = nxt[p];
    q = nxt[q];
  }
  reverseRun(nxt, back, half);
  return res;
}

function canFixWithOne(nxt, ch, n, head) {
  const t = firstMismatch(nxt, ch, head, n);
  if (t === -1) return true;
  let nodeT = head;
  for (let step = 0; step < t; step++) nodeT = nxt[nodeT];
  const m = n - 2 * t - 1;
  const okLeft = firstMismatch(nxt, ch, nxt[nodeT], m) === -1;
  const okRight = firstMismatch(nxt, ch, nodeT, m) === -1;
  return okLeft || okRight;
}

let pos = 0;
const t = Number(tokens[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(tokens[pos++]), head = Number(tokens[pos++]);
  const ch = " " + tokens[pos++];
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) nxt[i] = Number(tokens[pos++]);
  out.push(canFixWithOne(nxt, ch, n, head) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
