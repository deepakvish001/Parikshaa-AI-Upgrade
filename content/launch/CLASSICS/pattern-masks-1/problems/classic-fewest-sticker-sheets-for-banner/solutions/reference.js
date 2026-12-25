const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the fewest sheets that spell target, or -1.
function minSheets(target, sheets) {
  const m = target.length;
  const full = (1 << m) - 1, far = m + 1;
  const code = (c) => c.charCodeAt(0) - 97;
  const letters = sheets.map((word) => {
    const have = new Array(26).fill(0);
    for (const c of word) have[code(c)]++;
    return have;
  });
  const want = Array.from(target, code);
  const best = new Int32Array(full + 1).fill(far);
  best[0] = 0;
  const left = new Array(26);
  for (let mask = 0; mask < full; mask++) {
    if (best[mask] >= far) continue;
    let first = 0;
    while ((mask >> first) & 1) first++;
    for (const sheet of letters) {
      if (sheet[want[first]] === 0) continue;
      for (let c = 0; c < 26; c++) left[c] = sheet[c];
      let after = mask;
      for (let i = first; i < m; i++) {
        const c = want[i];
        if (!((after >> i) & 1) && left[c] > 0) {
          after |= 1 << i;
          left[c]--;
        }
      }
      if (best[mask] + 1 < best[after]) best[after] = best[mask] + 1;
    }
  }
  return best[full] < far ? best[full] : -1;
}

console.log(minSheets(data[0], data.slice(2)));
