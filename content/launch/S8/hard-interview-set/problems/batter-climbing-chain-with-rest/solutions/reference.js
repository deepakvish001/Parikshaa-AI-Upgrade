const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestClimb(score, G, D) {
  const n = score.length;
  let size = 1, top = 0;
  for (const x of score) top = Math.max(top, x);
  while (size <= top) size *= 2;
  const tree = new Int32Array(2 * size);
  const best = new Int32Array(n);
  let longest = 0;
  for (let i = 0; i < n; i++) {
    if (i >= G)
      for (let at = size + score[i - G]; at && tree[at] < best[i - G]; at >>= 1) tree[at] = best[i - G];
    let found = 0;
    for (let lo = size + Math.max(0, score[i] - D), hi = size + score[i]; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) found = Math.max(found, tree[lo++]);
      if (hi & 1) found = Math.max(found, tree[--hi]);
    }
    best[i] = found + 1;
    longest = Math.max(longest, best[i]);
  }
  return longest;
}

console.log(longestClimb(data.slice(3), data[1], data[2]));
