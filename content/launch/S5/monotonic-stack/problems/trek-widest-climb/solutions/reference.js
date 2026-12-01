const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// A climb is i < j with a[i] <= a[j]. Only a checkpoint lower than every checkpoint before it can be
// the best start, so the stack keeps those: values strictly falling from bottom to top.
function widestClimb(a) {
  const n = a.length;
  const st = [];
  for (let i = 0; i < n; i++) {
    if (st.length === 0 || a[i] < a[st[st.length - 1]]) st.push(i);
  }
  let best = 0;
  // Walk the ends from the right. A start popped by end j is done: any later end is to the left of j.
  for (let j = n - 1; j >= 0; j--) {
    while (st.length > 0 && a[st[st.length - 1]] <= a[j]) {
      best = Math.max(best, j - st[st.length - 1]);
      st.pop();
    }
  }
  return best;
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let q = 0; q < t; q++) {
  const n = data[pos++];
  out.push(String(widestClimb(data.slice(pos, pos + n))));
  pos += n;
}
console.log(out.join("\n"));
