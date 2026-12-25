const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// count[i] blankets of colour i. Return the smallest safe number of blankets, or -1.
function fewestPicks(count, k, m) {
  let worst = 0;
  const extra = new Int32Array(count.length);
  let ready = 0;
  for (let i = 0; i < count.length; i++) {
    const low = Math.min(count[i], k - 1);
    worst += low;
    extra[i] = count[i] - low;
    if (count[i] >= k) ready++;
  }
  if (ready < m) return -1;
  extra.sort();
  for (let i = 0; i < m - 1; i++) worst += extra[extra.length - 1 - i];
  return worst + 1;
}

console.log(String(fewestPicks(data.slice(3), data[1], data[2])));
