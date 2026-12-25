const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function gameResults(k, words, openings) {
  const go = [new Array(6).fill(0)];
  const bad = [false];
  for (const word of words) {
    let u = 0;
    for (let j = 0; j < word.length; j++) {
      const c = word.charCodeAt(j) - 97;
      if (go[u][c] === 0) {
        go[u][c] = go.length;
        go.push(new Array(6).fill(0));
        bad.push(false);
      }
      u = go[u][c];
    }
    bad[u] = true;
  }
  const size = go.length;
  const fail = new Int32Array(size);
  const order = [0];
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    if (u !== 0) bad[u] = bad[u] || bad[fail[u]];
    for (let c = 0; c < k; c++) {
      const v = go[u][c];
      if (v !== 0) {
        fail[v] = u !== 0 ? go[fail[u]][c] : 0;
        order.push(v);
      } else if (u !== 0) {
        go[u][c] = go[fail[u]][c];
      }
    }
  }
  const back = Array.from({ length: size }, () => []);
  const left = new Int32Array(size);
  const turns = new Int32Array(size);
  const wins = new Uint8Array(size);
  const queue = [];
  for (let u = 0; u < size; u++) {
    if (bad[u]) continue;
    for (let c = 0; c < k; c++) {
      const v = go[u][c];
      if (!bad[v]) {
        left[u]++;
        back[v].push(u);
      }
    }
    if (left[u] === 0) {
      turns[u] = 1;
      queue.push(u);
    }
  }
  for (let at = 0; at < queue.length; at++) {
    const v = queue[at];
    for (const u of back[v]) {
      if (turns[u]) continue;
      if (!wins[v]) {
        wins[u] = 1;
        turns[u] = turns[v] + 1;
        queue.push(u);
      } else if (--left[u] === 0) {
        turns[u] = turns[v] + 1;
        queue.push(u);
      }
    }
  }
  return openings.map((tune) => {
    let u = 0;
    for (let j = 0; j < tune.length; j++) u = go[u][tune.charCodeAt(j) - 97];
    if (!turns[u]) return "FOREVER";
    return (wins[u] ? "WIN " : "LOSE ") + turns[u];
  });
}

const k = Number(data[0]);
const m = Number(data[1]);
console.log(gameResults(k, data.slice(3, 3 + m), data.slice(3 + m)).join("\n"));
