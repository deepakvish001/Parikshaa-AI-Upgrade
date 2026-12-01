const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let w = 1; w <= t; w++) {
  const s = data[w];
  // let inside the loop: every word starts from 0.
  let blocks = 0, best = 0, cur = 0;
  for (const ch of s) {
    if ("aeiou".includes(ch)) {
      cur++;
      if (cur === 1) blocks++;
      if (cur > best) best = cur;
    } else {
      cur = 0;
    }
  }
  out.push(blocks + " " + best);
}
process.stdout.write(out.join("\n") + "\n");
