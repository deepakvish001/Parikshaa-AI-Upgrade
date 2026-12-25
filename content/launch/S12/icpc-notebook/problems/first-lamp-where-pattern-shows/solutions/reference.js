const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0] is switch 1. jobs holds [l, x]. Return one answer per job.
function lampsNeeded(a, jobs) {
  const n = a.length;
  const atL = Array.from({ length: n + 1 }, () => []);
  jobs.forEach((job, k) => atL[job[0]].push(k));
  const val = new Array(30).fill(0);
  const pos = new Array(30).fill(0);
  const answer = new Array(jobs.length).fill(0);
  for (let l = n; l >= 1; l--) {
    let v = a[l - 1];
    let p = l;
    for (let b = 29; b >= 0 && v; b--) {
      if (!((v >> b) & 1)) continue;
      if (!val[b]) { val[b] = v; pos[b] = p; break; }
      if (p < pos[b]) {
        [val[b], v] = [v, val[b]];
        [pos[b], p] = [p, pos[b]];
      }
      v ^= val[b];
    }
    for (const k of atL[l]) {
      let x = jobs[k][1];
      let last = l - 1;
      for (let b = 29; b >= 0; b--) {
        if (!((x >> b) & 1) || !val[b]) continue;
        x ^= val[b];
        last = Math.max(last, pos[b]);
      }
      answer[k] = x ? -1 : last - l + 1;
    }
  }
  return answer;
}

const n = data[0];
const q = data[1];
const a = data.slice(2, 2 + n);
const jobs = [];
for (let k = 0; k < q; k++) jobs.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(lampsNeeded(a, jobs).join("\n"));
