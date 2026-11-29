const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const out = []; // add each row (a string of stars) here, top to bottom

// Add the rows 1 .. n to out. Use recursion: first stairs(n - 1), then the row of n stars.
// Do not forget the base case.
function stairs(n) {
  // TODO: your code here
  return;
}

const n = Number(data[0]);
stairs(n);
process.stdout.write(out.join("\n") + "\n");
