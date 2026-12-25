const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function nextTag(tag, k, words) {
  const go = [new Array(10).fill(0)];
  const bad = [false];
  for (const word of words) {
    let u = 0;
    for (let j = 0; j < word.length; j++) {
      const c = word.charCodeAt(j) - 97;
      if (go[u][c] === 0) {
        go[u][c] = go.length;
        go.push(new Array(10).fill(0));
        bad.push(false);
      }
      u = go[u][c];
    }
    bad[u] = true;
  }
  const size = go.length;
  const n = tag.length;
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
  const room = new Int32Array(size).fill(n);
  const best = new Int32Array(size);
  const ready = [];
  for (let u = 0; u < size; u++) {
    if (bad[u]) continue;
    for (let c = 0; c < k; c++) {
      const v = go[u][c];
      if (!bad[v]) {
        left[u]++;
        back[v].push(u);
      }
    }
    if (left[u] === 0) ready.push(u);
  }
  for (let at = 0; at < ready.length; at++) {
    const v = ready[at];
    room[v] = best[v];
    for (const u of back[v]) {
      best[u] = Math.max(best[u], room[v] + 1);
      if (--left[u] === 0) ready.push(u);
    }
  }
  const seen = [0];
  for (let i = 0; i < n; i++) {
    const v = go[seen[seen.length - 1]][tag.charCodeAt(i) - 97];
    if (bad[v]) break;
    seen.push(v);
  }
  for (let i = Math.min(seen.length, n) - 1; i >= 0; i--) {
    let rest = n - i - 1;
    for (let c = tag.charCodeAt(i) - 96; c < k; c++) {
      let u = go[seen[i]][c];
      if (!bad[u] && room[u] >= rest) {
        const out = [tag.slice(0, i), String.fromCharCode(97 + c)];
        while (rest > 0) {
          rest--;
          for (let d = 0; d < k; d++) {
            const v = go[u][d];
            if (!bad[v] && room[v] >= rest) {
              u = v;
              out.push(String.fromCharCode(97 + d));
              break;
            }
          }
        }
        return out.join("");
      }
    }
  }
  return "NONE";
}

console.log(nextTag(data[3], Number(data[1]), data.slice(4)));
