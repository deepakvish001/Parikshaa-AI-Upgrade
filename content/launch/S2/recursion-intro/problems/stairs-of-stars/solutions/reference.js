const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const out = []; // the rows of the staircase, top to bottom

function stairs(n) {
  // Base case: a staircase with 0 steps has no rows.
  if (n === 0) return;
  // Leap of faith: stairs(n - 1) adds rows 1 .. n - 1. We add the row of n stars after it.
  stairs(n - 1);
  out.push("*".repeat(n));
}

const n = Number(data[0]);
stairs(n);
process.stdout.write(out.join("\n") + "\n");
