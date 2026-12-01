const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// For every diya i, the number of steps clockwise to the first strictly taller diya, or -1.
function stepsToTaller(h) {
  const n = h.length;
  const ans = new Array(n).fill(-1);
  const st = new Int32Array(n); // indices still waiting for a taller diya
  let top = -1;
  // Walk the circle twice: k = 0 .. 2n-1 visits diya k % n. The second lap only answers.
  for (let k = 0; k < 2 * n; k++) {
    const i = k % n;
    while (top >= 0 && h[st[top]] < h[i]) { // strictly taller only
      const j = st[top--];
      ans[j] = k - j;
    }
    if (k < n) st[++top] = i;
  }
  return ans;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const h = new Array(n);
  for (let i = 0; i < n; i++) h[i] = Number(data[pos++]);
  out.push(stepsToTaller(h).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
