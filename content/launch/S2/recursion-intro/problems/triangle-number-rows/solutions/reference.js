const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const out = []; // T(1), T(2), ... in the order they are found

function triangle(k) {
  // Base case: a stack with 0 rows has 0 laddoos. It is not printed.
  if (k === 0) return 0;
  // Leap of faith: triangle(k - 1) returns T(k - 1) and has already printed T(1) .. T(k - 1).
  const before = triangle(k - 1);
  const t = before + k;
  out.push(t);
  return t;
}

const n = Number(data[0]);
triangle(n);
process.stdout.write(out.join(" ") + "\n");
