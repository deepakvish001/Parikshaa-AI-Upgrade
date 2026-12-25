const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function packCrates(events) {
  const SIZE = 1 << 17;
  const cnt = new Float64Array(SIZE + 1);
  const tot = new Float64Array(SIZE + 1);
  const answers = [];
  for (const [kind, x] of events) {
    if (kind !== 3) {
      const step = kind === 1 ? 1 : -1;
      for (let i = x; i <= SIZE; i += i & -i) {
        cnt[i] += step;
        tot[i] += step * x;
      }
      continue;
    }
    let free = x;
    let taken = 0;
    while (true) {
      let k = 0;
      let s = 0;
      for (let i = Math.min(free, SIZE); i > 0; i &= i - 1) {
        k += cnt[i];
        s += tot[i];
      }
      if (k === 0) break;
      if (s <= free) {
        taken += k;
        free -= s;
        break;
      }
      const need = s - free;
      let below = 0;
      let total = 0;
      let pos = 0;
      for (let half = SIZE; half > 0; half >>= 1) {
        if (pos + half <= SIZE && total + tot[pos + half] < need) {
          pos += half;
          total += tot[pos];
          below += cnt[pos];
        }
      }
      const w = pos + 1;
      const left = Math.floor((need - total + w - 1) / w);
      taken += k - below - left;
      free -= s - total - left * w;
    }
    answers.push([taken, free]);
  }
  return answers;
}

const events = [];
for (let i = 0; i < data[0]; i++) events.push([data[2 * i + 1], data[2 * i + 2]]);
console.log(packCrates(events).map((a) => a.join(" ")).join("\n"));
