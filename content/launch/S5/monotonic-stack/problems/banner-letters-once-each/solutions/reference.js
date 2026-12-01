const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// last[c]: the last position of letter c. The stack holds the answer so far; a bigger letter on top
// is thrown out for a smaller new letter only if a later copy of it is still coming.
function stallCode(s) {
  const last = new Map();
  for (let i = 0; i < s.length; i++) last.set(s[i], i);
  const st = [];
  const used = new Set();
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (used.has(c)) continue;
    while (st.length > 0 && st[st.length - 1] > c && last.get(st[st.length - 1]) > i) {
      used.delete(st.pop());
    }
    st.push(c);
    used.add(c);
  }
  return st.join("");
}

const t = Number(data[0]);
const out = [];
for (let q = 1; q <= t; q++) out.push(stallCode(data[q]));
console.log(out.join("\n"));
