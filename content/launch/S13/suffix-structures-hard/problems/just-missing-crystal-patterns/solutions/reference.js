const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return an array: the number of beads after 1, 2, ..., n layers.
function missingBeads(k, s) {
  const cap = 2 * s.length + 2;
  const nxt = new Int32Array(cap * 26); // state 0 is the empty string, 0 means "no transition"
  const link = new Int32Array(cap);
  const len = new Int32Array(cap);
  const kids = new Int32Array(cap);
  const reads = new Int32Array(cap);
  link[0] = -1;
  let states = 1;
  let last = 0;
  let total = k;
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const x = s.charCodeAt(i) - 97;
    const cur = states++;
    let p = last;
    let up = 0;
    len[cur] = i + 1;
    while (p !== -1 && nxt[p * 26 + x] === 0) {
      nxt[p * 26 + x] = cur;
      reads[p]++;
      total += kids[p] * (len[p] + 2);
      total -= p > 0 ? len[link[p]] + 2 : 1;
      p = link[p];
    }
    if (p !== -1) {
      up = nxt[p * 26 + x];
      if (len[up] !== len[p] + 1) {
        const q = up;
        up = states++;
        nxt.copyWithin(up * 26, q * 26, q * 26 + 26);
        reads[up] = reads[q];
        link[up] = link[q];
        len[up] = len[p] + 1;
        kids[up] = 1;
        link[q] = up;
        while (p !== -1 && nxt[p * 26 + x] === q) {
          nxt[p * 26 + x] = up;
          p = link[p];
        }
      }
    }
    link[cur] = up;
    kids[up]++;
    total += reads[up] * (len[up] + 2);
    last = cur;
    out.push(total);
  }
  return out;
}

console.log(missingBeads(Number(data[1]), data[2]).join("\n"));
