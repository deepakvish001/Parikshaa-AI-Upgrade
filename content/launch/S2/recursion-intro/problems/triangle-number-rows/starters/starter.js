const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const out = []; // push T(1), T(2), ..., T(n) here, in this order

// Return T(k) = T(k - 1) + k, and push T(k) to out on the way back up.
function triangle(k) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
triangle(n);
process.stdout.write(out.join(" ") + "\n");
