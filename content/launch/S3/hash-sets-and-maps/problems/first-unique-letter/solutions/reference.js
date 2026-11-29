const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const out = new Array(q);
for (let t = 0; t < q; t++) {
  const s = data[1 + t];
  // Pass 1: count every letter. Pass 2: the first letter whose count is 1.
  const cnt = new Map();
  for (const ch of s) cnt.set(ch, (cnt.get(ch) || 0) + 1);
  let ans = -1;
  for (let i = 0; i < s.length; i++) {
    if (cnt.get(s[i]) === 1) {
      ans = i + 1;
      break;
    }
  }
  out[t] = ans;
}
process.stdout.write(out.join("\n") + "\n");
