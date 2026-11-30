// A JavaScript array is the stack: push, pop, and st[st.length - 1] for the top.
// pop() on an empty array returns undefined instead of failing, so check the length first.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const want = { ")": "(", "]": "[", "}": "{" };
const out = [];
for (let k = 1; k <= t; k++) {
  const s = data[k];
  const st = [];
  let depth = 0;
  let ok = true;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "(" || c === "[" || c === "{") {
      st.push(c);
      if (st.length > depth) depth = st.length;
    } else if (st.length > 0 && st[st.length - 1] === want[c]) {
      st.pop();
    } else {
      ok = false;
      break;
    }
  }
  out.push(ok && st.length === 0 ? "YES " + depth : "NO");
}
process.stdout.write(out.join("\n") + "\n");
