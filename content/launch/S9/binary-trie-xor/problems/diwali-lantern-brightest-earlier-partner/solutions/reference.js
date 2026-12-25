const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [glow, ways] for each lantern.
function brightestPartners(n, code) {
  const child = new Int32Array(2 * (30 * n + 2));
  const through = new Int32Array(30 * n + 2);
  let nodes = 1;
  const answer = [];
  for (let i = 0; i < n; i++) {
    const value = code[i];
    if (i === 0) {
      answer.push([-1, 0]);
    } else {
      let node = 1;
      let glow = 0;
      for (let b = 29; b >= 0; b--) {
        let want = ((value >> b) & 1) ^ 1;
        if (child[2 * node + want]) glow |= 1 << b;
        else want ^= 1;
        node = child[2 * node + want];
      }
      answer.push([glow, through[node]]);
    }
    let node = 1;
    for (let b = 29; b >= 0; b--) {
      const slot = 2 * node + ((value >> b) & 1);
      if (!child[slot]) child[slot] = ++nodes;
      node = child[slot];
      through[node]++;
    }
  }
  return answer;
}

console.log(brightestPartners(data[0], data.slice(1)).map((p) => p.join(" ")).join("\n"));
