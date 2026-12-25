const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function widestPosition(codes) {
  let total = 0;
  for (const c of codes) total += c.length;
  const children = new Int32Array((total + 1) * 26);
  const perDepth = new Int32Array(total + 1);
  let used = 1;
  for (const code of codes) {
    let node = 0;
    for (let d = 1; d <= code.length; d++) {
      const at = node * 26 + code.charCodeAt(d - 1) - 97;
      if (!children[at]) {
        children[at] = used++;
        perDepth[d]++;
      }
      node = children[at];
    }
  }
  let best = 1;
  for (let d = 2; d <= total; d++) {
    if (perDepth[d] > perDepth[best]) best = d;
  }
  return [best, perDepth[best]];
}

console.log(widestPosition(data.slice(1)).join(" "));
