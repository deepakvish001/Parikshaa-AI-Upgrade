const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bestShare(k, codes) {
  let size = 1;
  for (const c of codes) size += c.length;
  const children = new Int32Array(size * 26);
  const cnt = new Int32Array(size);
  let used = 1;
  for (const code of codes) {
    let node = 0;
    for (let i = 0; i < code.length; i++) {
      const at = node * 26 + code.charCodeAt(i) - 97;
      if (!children[at]) children[at] = used++;
      node = children[at];
      cnt[node]++;
    }
  }
  let total = 0;
  for (let node = 1; node < used; node++) total += Math.floor(cnt[node] / k);
  return total;
}

console.log(bestShare(Number(data[1]), data.slice(2)));
