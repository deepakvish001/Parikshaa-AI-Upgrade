const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function build(words, values) {
  let cap = 1;
  for (const w of words) cap += w.length;
  const go = new Int32Array(cap * 26), fail = new Int32Array(cap), depth = new Int32Array(cap);
  const total = new Float64Array(cap);
  let size = 1;
  for (let i = 0; i < words.length; i++) {
    let node = 0;
    for (let k = 0; k < words[i].length; k++) {
      const at = node * 26 + words[i].charCodeAt(k) - 97;
      if (!go[at]) {
        depth[size] = depth[node] + 1;
        go[at] = size++;
      }
      node = go[at];
    }
    total[node] += values[i];
  }
  const order = [0];
  for (let i = 0; i < order.length; i++) {
    const node = order[i];
    for (let c = 0; c < 26; c++) {
      const next = go[node * 26 + c];
      if (next && depth[next] === depth[node] + 1) {
        fail[next] = node ? go[fail[node] * 26 + c] : 0;
        total[next] += total[fail[next]];
        order.push(next);
      } else {
        go[node * 26 + c] = node ? go[fail[node] * 26 + c] : 0;
      }
    }
  }
  return { go, fail, depth, total };
}

// Return [length, start] with a 1-based start, or null.
function shortestCut(words, values, need, tape) {
  // TODO: your code here
  return null;
}

// read the input, solve, print
