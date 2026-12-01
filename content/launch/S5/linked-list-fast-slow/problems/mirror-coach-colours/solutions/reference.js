const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Reverse the chain that starts at start (it ends at 0). Return the new first coach.
function reverseChain(nxt, start) {
  let prev = 0;
  let cur = start;
  while (cur !== 0) {
    const after = nxt[cur];
    nxt[cur] = prev;
    prev = cur;
    cur = after;
  }
  return prev;
}

function isMirror(val, nxt, head) {
  // 1. Find the end of the first half: slow stops on the first middle coach.
  let slow = head;
  let fast = head;
  while (nxt[fast] !== 0 && nxt[nxt[fast]] !== 0) {
    slow = nxt[slow];
    fast = nxt[nxt[fast]];
  }
  // 2. Reverse the second half. 3. Compare. 4. Put the train back.
  const second = reverseChain(nxt, nxt[slow]);
  let p = head;
  let q = second;
  let ok = true;
  while (q !== 0) {
    if (val[p] !== val[q]) {
      ok = false;
      break;
    }
    p = nxt[p];
    q = nxt[q];
  }
  nxt[slow] = reverseChain(nxt, second);
  return ok;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const head = Number(data[pos++]);
  const val = new Int32Array(n + 1);
  const nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) val[i] = Number(data[pos++]);
  for (let i = 1; i <= n; i++) nxt[i] = Number(data[pos++]);
  out.push(isMirror(val, nxt, head) ? "YES" : "NO");
  // Walk the train again from the engine: it must be exactly as it was.
  const codes = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) codes.push(val[cur]);
  out.push(codes.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
