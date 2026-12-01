const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const OPEN_OF = { ")": "(", "]": "[", "}": "{" };

// Returns [length, start] of the longest balanced stretch, start counted from 1;
// the leftmost one on ties; [0, 0] if there is none.
function longestBalanced(s) {
  let st = [-1]; // st[0] is the wall; above it, indices of openers waiting for a closer
  let best = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "(" || c === "[" || c === "{") st.push(i);
    else if (st.length > 1 && s[st[st.length - 1]] === OPEN_OF[c]) {
      st.pop();
      const length = i - st[st.length - 1];
      if (length > best) {
        best = length;
        start = st[st.length - 1] + 2;
      }
    } else st = [i]; // a bad closer is the new wall
  }
  return [best, start];
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(longestBalanced(data[1 + q]).join(" "));
process.stdout.write(out.join("\n") + "\n");
