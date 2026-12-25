const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestSteps(mall) {
  const R = mall.length, C = mall[0].length;
  const flat = mall.join("");
  const dist = new Int32Array(R * C * 16).fill(-1);
  const start = flat.indexOf("S") * 16;
  dist[start] = 0;
  const queue = [start];
  const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1];
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head], cell = state >> 4, mask = state & 15;
    if (flat[cell] === "E") return dist[state];
    for (let d = 0; d < 4; d++) {
      const y = Math.floor(cell / C) + dr[d], x = (cell % C) + dc[d];
      if (y < 0 || y >= R || x < 0 || x >= C) continue;
      const ch = flat[y * C + x];
      if (ch === "#" || (ch >= "A" && ch <= "D" && !((mask >> (ch.charCodeAt(0) - 65)) & 1))) continue;
      let after = mask;
      if (ch >= "a" && ch <= "d") after ^= 1 << (ch.charCodeAt(0) - 97);
      const nxt = (y * C + x) * 16 + after;
      if (dist[nxt] < 0) {
        dist[nxt] = dist[state] + 1;
        queue.push(nxt);
      }
    }
  }
  return -1;
}

const R = Number(data[0]);
console.log(fewestSteps(data.slice(2, 2 + R)));
