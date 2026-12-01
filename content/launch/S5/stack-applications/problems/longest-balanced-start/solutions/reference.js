const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// For every closer, the opener it needs.
const MATCH = { ")": "(", "]": "[", "}": "{", ">": "<" };

function longestBalancedPrefix(s) {
  const st = []; // openers that are still waiting; st[st.length - 1] is the newest
  let best = 0; // the longest balanced prefix found so far
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (!(c in MATCH)) {
      st.push(c);
    } else {
      if (st.length === 0 || st[st.length - 1] !== MATCH[c]) break;
      st.pop();
      if (st.length === 0) best = i + 1;
    }
  }
  return best;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(String(longestBalancedPrefix(data[1 + q])));
process.stdout.write(out.join("\n") + "\n");
