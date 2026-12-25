const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countClips(show, k, jingles) {
  let cap = 1;
  for (const word of jingles) cap += word.length;
  const go = new Int32Array(26 * cap);
  const shortest = new Int32Array(cap);
  let size = 1;
  for (const word of jingles) {
    let u = 0;
    for (let j = 0; j < word.length; j++) {
      const slot = 26 * u + word.charCodeAt(j) - 97;
      if (go[slot] === 0) go[slot] = size++;
      u = go[slot];
    }
    shortest[u] = word.length;
  }
  const fail = new Int32Array(size);
  const order = new Int32Array(size);
  let tail = 1;
  for (let at = 0; at < tail; at++) {
    const u = order[at];
    for (let c = 0; c < 26; c++) {
      const v = go[26 * u + c];
      if (v !== 0) {
        fail[v] = u !== 0 ? go[26 * fail[u] + c] : 0;
        if (shortest[fail[v]] !== 0) shortest[v] = shortest[fail[v]];
        order[tail++] = v;
      } else if (u !== 0) {
        go[26 * u + c] = go[26 * fail[u] + c];
      }
    }
  }
  const n = show.length;
  const first = new Int32Array(n + 1).fill(n);
  let u = 0;
  for (let end = 0; end < n; end++) {
    u = go[26 * u + show.charCodeAt(end) - 97];
    if (shortest[u] !== 0) {
      const start = end - shortest[u] + 1;
      first[start] = Math.min(first[start], end);
    }
  }
  let jump = new Int32Array(n + 2).fill(n + 1);
  let best = n;
  for (let l = n - 1; l >= 0; l--) {
    best = Math.min(best, first[l]);
    if (best < n) jump[l] = best + 1;
  }
  const pos = new Int32Array(n);
  for (let l = 0; l < n; l++) pos[l] = l;
  for (let left = k; left > 0; ) {
    if (left & 1) for (let l = 0; l < n; l++) pos[l] = jump[pos[l]];
    left >>= 1;
    if (left > 0) {
      const twice = new Int32Array(n + 2);
      for (let x = 0; x < n + 2; x++) twice[x] = jump[jump[x]];
      jump = twice;
    }
  }
  let total = 0;
  for (let l = 0; l < n; l++) if (pos[l] <= n) total += n - pos[l] + 1;
  return total;
}

console.log(countClips(data[3], Number(data[2]), data.slice(4)));
