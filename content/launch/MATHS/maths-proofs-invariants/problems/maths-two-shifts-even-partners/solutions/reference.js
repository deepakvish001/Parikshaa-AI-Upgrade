const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows[i][j] is "1" when i and j are partners. Return a string of 0 and 1.
function splitShifts(n, rows) {
  const words = Math.ceil(n / 32);
  const adj = [];
  const odd = new Int32Array(words);
  const ones = new Int32Array(words);
  const has = (set, i) => (set[i >> 5] >>> (i & 31)) & 1;
  for (let i = 0; i < n; i++) {
    const row = new Int32Array(words);
    let degree = 0;
    for (let j = 0; j < n; j++) {
      if (rows[i][j] === "1") {
        row[j >> 5] |= 1 << (j & 31);
        degree++;
      }
    }
    adj.push(row);
    if (degree % 2) odd[i >> 5] |= 1 << (i & 31);
  }
  const gone = [];
  const removed = [];
  for (;;) {
    let v = 0;
    while (v < n && !has(odd, v)) v++;
    if (v === n) break;
    const near = adj[v].slice();
    for (let u = 0; u < n; u++) {
      if (!has(near, u)) continue;
      const row = adj[u];
      for (let w = 0; w < words; w++) row[w] ^= near[w];
      row[u >> 5] ^= 1 << (u & 31);
      row[v >> 5] &= ~(1 << (v & 31));
    }
    for (let w = 0; w < words; w++) odd[w] ^= near[w];
    odd[v >> 5] &= ~(1 << (v & 31));
    gone.push(v);
    removed.push(near);
  }
  const side = new Array(n).fill("0");
  for (let k = gone.length - 1; k >= 0; k--) {
    const v = gone[k];
    let parity = 0;
    for (let w = 0; w < words; w++) {
      let both = removed[k][w] & ones[w];
      while (both) {
        both &= both - 1;
        parity ^= 1;
      }
    }
    if (parity === 0) {
      side[v] = "1";
      ones[v >> 5] |= 1 << (v & 31);
    }
  }
  return side.join("");
}

const n = Number(data[0]);
console.log(splitShifts(n, data.slice(1)));
