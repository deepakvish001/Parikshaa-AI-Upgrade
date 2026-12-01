const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// jobs: [l, r] pairs; the stove burns during [l, r), so a job ending at 20 and one starting at 20 join.
function stoveReport(jobs) {
  jobs.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  let start = jobs[0][0];
  let end = jobs[0][1];
  let total = 0;
  let burns = 1;
  for (let i = 1; i < jobs.length; i++) {
    const [l, r] = jobs[i];
    if (l <= end) {
      // Touches or overlaps the current burn: keep the larger end.
      end = Math.max(end, r);
    } else {
      // A real gap: close this burn and light the stove again.
      total += end - start;
      start = l;
      end = r;
      burns += 1;
    }
  }
  total += end - start;
  return [total, burns];
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const jobs = [];
  for (let i = 0; i < n; i++) {
    jobs.push([Number(data[pos]), Number(data[pos + 1])]);
    pos += 2;
  }
  const [total, burns] = stoveReport(jobs);
  out.push(total + " " + burns);
}
process.stdout.write(out.join("\n") + "\n");
