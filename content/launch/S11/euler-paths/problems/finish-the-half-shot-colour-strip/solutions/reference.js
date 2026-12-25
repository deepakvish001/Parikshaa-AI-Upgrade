const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the smallest finished strip that begins with shot, or "-1".
function finishStrip(k, L, shot) {
  const total = k ** L;
  const nodes = total / k;
  const used = new Uint8Array(total);
  let code = 0;
  for (let i = 0; i < shot.length; i++) {
    code = (code * k + Number(shot[i])) % total;
    if (i >= L - 1) {
      if (used[code]) return "-1";
      used[code] = 1;
    }
  }
  const left = total - (shot.length - L + 1);
  const pointer = new Int32Array(nodes);
  const path = [[code % nodes, -1]];
  const digits = [];
  while (path.length) {
    const [node, came] = path[path.length - 1];
    let d = pointer[node];
    const base = node * k;
    while (d < k && used[base + d]) d++;
    if (d < k) {
      pointer[node] = d + 1;
      used[base + d] = 1;
      path.push([(base + d) % nodes, d]);
    } else {
      path.pop();
      if (came >= 0) digits.push(came);
    }
  }
  if (digits.length !== left) return "-1";
  return shot + digits.reverse().join("");
}

console.log(finishStrip(Number(data[0]), Number(data[1]), data[2]));
