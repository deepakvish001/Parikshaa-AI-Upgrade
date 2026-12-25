const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events holds [type, a, b]; b is 0 for types 1 and 2. Return the answers of type 3.
function closestGaps(m, years, events) {
  const S = 224;
  const have = new Int32Array(m + 1);
  const gap = new Uint8Array(m + 1).fill(1);
  gap[0] = 0;
  for (const y of years) {
    have[y]++;
    gap[y] = 0;
  }
  const block = new Int32Array(Math.floor(m / S) + 1);
  const before = new Int32Array(block.length + 1);
  for (let y = 1; y <= m; y++) block[(y / S) | 0] += gap[y];
  const upto = (i) => {
    const j = (i / S) | 0;
    let total = before[j];
    for (let y = j * S; y <= i; y++) total += gap[y];
    return total;
  };
  const out = [];
  for (const [t, x, k] of events) {
    if (t === 1) {
      if (have[x] === 0) {
        gap[x] = 0;
        block[(x / S) | 0]--;
      }
      have[x]++;
    } else if (t === 2) {
      have[x]--;
      if (have[x] === 0) {
        gap[x] = 1;
        block[(x / S) | 0]++;
      }
    } else {
      for (let j = 0; j < block.length; j++) before[j + 1] = before[j] + block[j];
      let found = -1;
      if (before[block.length] >= k) {
        let low = 0, high = m;
        while (low < high) {
          const mid = (low + high) >> 1;
          if (upto(Math.min(m, x + mid)) - upto(Math.max(0, x - mid - 1)) >= k) high = mid;
          else low = mid + 1;
        }
        const d = low;
        const inside = d ? upto(Math.min(m, x + d - 1)) - upto(Math.max(0, x - d)) : 0;
        if (x - d >= 1 && gap[x - d] && k === inside + 1) found = x - d;
        else found = x + d;
      }
      out.push(found);
    }
  }
  return out;
}

let at = 0;
const m = data[at++], n = data[at++], q = data[at++];
const years = data.slice(at, at + n);
at += n;
const events = [];
for (let i = 0; i < q; i++) {
  const t = data[at++], a = data[at++];
  events.push([t, a, t === 3 ? data[at++] : 0]);
}
console.log(closestGaps(m, years, events).join("\n"));
