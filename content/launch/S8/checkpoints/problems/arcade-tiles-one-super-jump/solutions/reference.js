const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest score from tile 1 to tile n with one super jump.
function bestScore(k, point) {
  const n = point.length;
  const fr = new Array(n).fill(-Infinity);
  const used = new Array(n).fill(-Infinity);
  fr[0] = point[0];
  const fq = [0], uq = [0];
  let fh = 0, uh = 0, top = point[0];
  for (let i = 1; i < n; i++) {
    if (fh < fq.length && fq[fh] < i - k) fh++;
    if (uh < uq.length && uq[uh] < i - k) uh++;
    if (fh < fq.length) fr[i] = fr[fq[fh]] + point[i];
    let best = top;
    if (uh < uq.length) best = Math.max(best, used[uq[uh]]);
    used[i] = best + point[i];
    top = Math.max(top, fr[i]);
    while (fq.length > fh && fr[fq[fq.length - 1]] <= fr[i]) fq.pop();
    fq.push(i);
    while (uq.length > uh && used[uq[uq.length - 1]] <= used[i]) uq.pop();
    uq.push(i);
  }
  return Math.max(fr[n - 1], used[n - 1]);
}

console.log(bestScore(data[1], data.slice(2)));
