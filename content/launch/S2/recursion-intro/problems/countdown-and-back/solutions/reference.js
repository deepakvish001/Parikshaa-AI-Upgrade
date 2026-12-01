const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const out = []; // the step numbers called, in order

function downAndBack(n) {
  // Base case: no steps left, so turn around.
  if (n === 0) return;
  out.push(n);
  // Leap of faith: downAndBack(n - 1) does the whole trip below step n.
  downAndBack(n - 1);
  out.push(n);
}

const n = Number(data[0]);
downAndBack(n);
process.stdout.write(out.join(" ") + "\n");
