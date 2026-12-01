const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// nxt[i] is the guard after guard i on the roster (0 = none); guards are 1..n.
// Moves the last guard to the top k times, in O(n) for any k, and returns the new first guard.
// k can be up to 10^18, more than a Number holds exactly, so it is a BigInt.
function rotateRight(nxt, head, k) {
  let n = 1;
  let tail = head;
  while (nxt[tail] !== 0) {
    tail = nxt[tail];
    n++;
  }
  const r = Number(k % BigInt(n));
  if (r === 0) return head;
  let newTail = head;
  for (let i = 0; i < n - r - 1; i++) newTail = nxt[newTail];
  const newHead = nxt[newTail];
  nxt[newTail] = 0;
  nxt[tail] = head;
  return newHead;
}

let p = 0;
const t = Number(tokens[p++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(tokens[p++]);
  let head = Number(tokens[p++]);
  const k = BigInt(tokens[p++]);
  const badge = new Int32Array(n + 1), nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) badge[i] = Number(tokens[p++]);
  for (let i = 1; i <= n; i++) nxt[i] = Number(tokens[p++]);
  head = rotateRight(nxt, head, k);
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(badge[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
