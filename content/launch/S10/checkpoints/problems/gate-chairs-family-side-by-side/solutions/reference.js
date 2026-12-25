const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return an array with one answer for every family.
function lastMoment(n, chair, families) {
  const k = chair.length;
  const len = new Int32Array(n + 2);
  const best = new Int32Array(k + 1);
  const taken = new Uint8Array(n + 2);
  for (const c of chair) taken[c] = 1;
  let run = 0;
  for (let c = 1; c <= n + 1; c++) {
    if (c <= n && !taken[c]) {
      run++;
    } else if (run) {
      len[c - 1] = run;
      len[c - run] = run;
      best[k] = Math.max(best[k], run);
      run = 0;
    }
  }
  for (let t = k; t >= 1; t--) {
    const c = chair[t - 1];
    taken[c] = 0;
    const left = c > 1 && !taken[c - 1] ? len[c - 1] : 0;
    const right = c < n && !taken[c + 1] ? len[c + 1] : 0;
    const joined = left + right + 1;
    len[c - left] = joined;
    len[c + right] = joined;
    best[t - 1] = Math.max(best[t], joined);
  }
  return families.map((f) => {
    let lo = 0;
    let hi = k + 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (best[mid] >= f) lo = mid + 1;
      else hi = mid;
    }
    return lo - 1;
  });
}

const [n, k] = data;
console.log(lastMoment(n, data.slice(3, 3 + k), data.slice(3 + k)).join(" "));
