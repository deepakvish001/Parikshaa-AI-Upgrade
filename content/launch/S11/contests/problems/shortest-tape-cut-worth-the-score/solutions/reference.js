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
  const front = build(words, values);
  const back = build(words.map((w) => [...w].reverse().join("")), values);
  const n = tape.length;
  const ahead = new Int32Array(n);
  for (let i = n - 1, node = 0; i >= 0; i--) ahead[i] = node = back.go[node * 26 + tape.charCodeAt(i) - 97];
  const up = [back.fail];
  for (let j = 1; j < 17; j++) up.push(up[j - 1].map((x) => up[j - 1][x]));
  let best = null, worth = 0, left = 0, state = 0;
  for (let right = 0; right < n; right++) {
    state = front.go[state * 26 + tape.charCodeAt(right) - 97];
    worth += front.total[state];
    while (true) {
      const size = right - left + 1;
      if (size === 0) break;
      let node = ahead[left];
      if (back.depth[node] > size) {
        for (let j = 16; j >= 0; j--) {
          if (back.depth[up[j][node]] > size) node = up[j][node];
        }
        node = back.fail[node];
      }
      if (worth - back.total[node] < need) break;
      worth -= back.total[node];
      left++;
      if (front.depth[state] > size - 1) state = front.fail[state];
    }
    const size = right - left + 1;
    if (worth >= need && (best === null || size < best[0])) best = [size, left + 1];
  }
  return best;
}

const m = Number(data[0]);
const need = Number(data[1]);
const words = [], values = [];
for (let i = 0; i < m; i++) {
  words.push(data[2 + 2 * i]);
  values.push(Number(data[3 + 2 * i]));
}
const best = shortestCut(words, values, need, data[2 + 2 * m]);
console.log(best === null ? "-1" : best.join(" "));
