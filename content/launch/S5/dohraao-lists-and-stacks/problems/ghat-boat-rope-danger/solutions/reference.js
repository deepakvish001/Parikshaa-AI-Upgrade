const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// For every day d, the first later day j with a[j] > a[d] + c; the answer is j - d, or -1.
// st is a stack of days; going from the right it holds the chain of next strictly higher days,
// so the levels strictly fall from st[0] to the top, and a binary search finds the answer.
function daysToDanger(a, c) {
  const n = a.length;
  const ans = new Array(n).fill(-1);
  const st = [];
  for (let d = n - 1; d >= 0; d--) {
    const limit = a[d] + c;
    let lo = 0;
    let hi = st.length - 1;
    let best = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (a[st[mid]] > limit) {
        best = mid; // a candidate; look nearer the top for a closer one
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    ans[d] = best >= 0 ? st[best] - d : -1;
    while (st.length > 0 && a[st[st.length - 1]] <= a[d]) st.pop(); // day d hides lower-or-equal days
    st.push(d);
  }
  return ans;
}

const n = Number(data[0]);
const c = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
process.stdout.write(daysToDanger(a, c).join(" ") + "\n");
