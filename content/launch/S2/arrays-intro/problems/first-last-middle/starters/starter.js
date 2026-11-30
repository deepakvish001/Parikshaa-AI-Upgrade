const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the first mark of the list.
function firstMark(a) {
  // TODO: your code here
  return 0;
}

// Return the last mark of the list.
function lastMark(a) {
  // TODO: your code here
  return 0;
}

// Return the middle mark: the one in box (n - 1) / 2, rounded down.
function middleMark(a) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const n = Number(data[pos]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos + 1 + i]);
  pos += 1 + n;
  out.push(firstMark(a) + " " + lastMark(a) + " " + middleMark(a));
}
process.stdout.write(out.join("\n") + "\n");
