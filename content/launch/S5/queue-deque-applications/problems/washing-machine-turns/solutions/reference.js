const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Round robin on a queue of (student, minutes left), with time jumps over rounds where nobody finishes.
// Times stay below about 2 * 10^12 and k * s * m below about 2 * 10^12 too, far under 2^53, so numbers are exact.
function finishTimes(p, s) {
  const n = p.length;
  const fin = new Array(n).fill(0);
  let who = [];
  let left = [];
  for (let i = 0; i < n; i++) {
    who.push(i);
    left.push(p[i]);
  }
  let t = 0;
  while (who.length > 0) {
    const m = who.length;
    // k full rounds can be skipped: every student still needs more than k * s minutes after them.
    let k = Infinity;
    for (let r = 0; r < m; r++) k = Math.min(k, Math.floor((left[r] - 1) / s));
    t += k * s * m;
    const nextWho = [];
    const nextLeft = [];
    for (let r = 0; r < m; r++) {
      const l = left[r] - k * s;
      const use = Math.min(s, l);
      t += use;
      if (l === use) fin[who[r]] = t;
      else {
        nextWho.push(who[r]);
        nextLeft.push(l - use);
      }
    }
    who = nextWho;
    left = nextLeft;
  }
  return fin;
}

const n = Number(data[0]);
const s = Number(data[1]);
const p = [];
for (let i = 0; i < n; i++) p.push(Number(data[2 + i]));
process.stdout.write(finishTimes(p, s).join("\n") + "\n");
