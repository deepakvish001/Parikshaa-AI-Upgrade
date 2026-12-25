const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kinds[i] is "L" or "U" for motifs[i]. Return ["FIRST", t], ["SECOND", t] or ["DRAW", 0].
function borderGame(k, kinds, motifs) {
  let total = 1;
  for (const word of motifs) total += word.length;
  const nxt = new Int32Array(total * 8);
  const bad = new Uint8Array(total);
  const good = new Uint8Array(total);
  let states = 1;
  for (let i = 0; i < motifs.length; i++) {
    let u = 0;
    for (const ch of motifs[i]) {
      const c = ch.charCodeAt(0) - 97;
      if (!nxt[u * 8 + c]) nxt[u * 8 + c] = states++;
      u = nxt[u * 8 + c];
    }
    if (kinds[i] === "U") bad[u] = 1;
    else good[u] = 1;
  }
  const fail = new Int32Array(states);
  const order = [0];
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    for (let c = 0; c < k; c++) {
      const v = nxt[u * 8 + c];
      const back = u ? nxt[fail[u] * 8 + c] : 0;
      if (v) {
        fail[v] = back;
        bad[v] |= bad[back];
        good[v] |= good[back];
        order.push(v);
      } else {
        nxt[u * 8 + c] = back;
      }
    }
  }
  const result = new Int32Array(states);
  const length = new Int32Array(states);
  const left = new Int32Array(states);
  const before = Array.from({ length: states }, () => []);
  const queue = [];
  for (let u = 0; u < states; u++) {
    if (bad[u] || good[u]) continue;
    for (let c = 0; c < k; c++) {
      const v = nxt[u * 8 + c];
      if (bad[v]) continue;
      if (good[v]) result[u] = 1;
      else {
        left[u]++;
        before[v].push(u);
      }
    }
    if (result[u] === 1 || left[u] === 0) {
      if (result[u] === 0) result[u] = -1;
      length[u] = 1;
      queue.push(u);
    }
  }
  for (let head = 0; head < queue.length; head++) {
    const v = queue[head];
    for (const u of before[v]) {
      if (result[u]) continue;
      if (result[v] === 1) {
        left[u]--;
        if (left[u]) continue;
      }
      result[u] = -result[v];
      length[u] = length[v] + 1;
      queue.push(u);
    }
  }
  if (result[0] === 0) return ["DRAW", 0];
  return [result[0] === 1 ? "FIRST" : "SECOND", length[0]];
}

const kinds = [];
const motifs = [];
for (let i = 2; i < data.length; i += 2) {
  kinds.push(data[i]);
  motifs.push(data[i + 1]);
}
const [winner, t] = borderGame(Number(data[0]), kinds, motifs);
console.log(winner === "DRAW" ? winner : winner + " " + t);
