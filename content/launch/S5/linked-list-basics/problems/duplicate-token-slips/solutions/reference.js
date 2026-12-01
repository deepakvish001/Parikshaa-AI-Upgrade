const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// tok[i] is the token on slip i, nxt[i] the slip after it (0 = none).
// The tokens never go down along the chain, so equal tokens sit next to each other.
// Keep the first slip of every token; return how many slips were unlinked.
function removeDuplicates(tok, nxt, head) {
  let removed = 0;
  let cur = head;
  while (nxt[cur] !== 0) {
    const after = nxt[cur];
    if (tok[after] === tok[cur]) {
      nxt[cur] = nxt[after];
      removed++;
    } else {
      cur = after;
    }
  }
  return removed;
}

let p = 0;
const t = data[p++];
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = data[p++];
  const head = data[p++];
  const tok = new Int32Array(n + 1), nxt = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) tok[i] = data[p++];
  for (let i = 1; i <= n; i++) nxt[i] = data[p++];
  const removed = removeDuplicates(tok, nxt, head);
  out.push(String(removed));
  const line = [];
  for (let cur = head; cur !== 0; cur = nxt[cur]) line.push(tok[cur]);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
