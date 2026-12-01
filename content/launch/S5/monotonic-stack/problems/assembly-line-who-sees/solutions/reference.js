const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// ans[i] = how many students to the right student i can see. i sees j if everybody between
// them is strictly shorter than both h[i] and h[j].
function countVisible(h) {
  const n = h.length;
  const ans = new Array(n).fill(0);
  const st = new Int32Array(n); // from top to bottom the heights strictly go up
  let top = -1;
  for (let i = n - 1; i >= 0; i--) {
    let seen = 0;
    while (top >= 0 && h[st[top]] < h[i]) { // shorter: seen by i, hidden from the left
      top--;
      seen++;
    }
    if (top >= 0) {
      seen++; // the first one at least as tall as i
      if (h[st[top]] === h[i]) top--; // same height: hidden behind i from now on
    }
    ans[i] = seen;
    st[++top] = i;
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
  out.push(countVisible(h).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
