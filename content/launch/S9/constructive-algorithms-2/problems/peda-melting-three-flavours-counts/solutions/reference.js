const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the letters in order, or null when impossible.
function meltPlan(a, b, c, x, y, z) {
  const have = [a, b, c];
  const want = [x, y, z];
  const gap = have.map((v, i) => v - want[i]);
  if ((gap[0] - gap[1]) % 3 !== 0 || (gap[0] - gap[2]) % 3 !== 0) return null;
  const m = Math.max(...gap);
  if (m === 0) return "";
  if (have.filter((v) => v > 0).length < 2) return null;
  const times = gap.map((g) => (m - g) / 3);
  const out = [];
  for (let step = 0; step < m; step++) {
    let best = 0;
    while (!(times[best] && have[(best + 1) % 3] && have[(best + 2) % 3])) best++;
    times[best]--;
    for (let i = 0; i < 3; i++) have[i]--;
    have[best] += 3;
    out.push("KPC"[best]);
  }
  return out.join("");
}

const plan = meltPlan(...data);
if (plan === null) console.log(-1);
else {
  console.log(plan.length);
  if (plan.length > 0) console.log(plan);
}
