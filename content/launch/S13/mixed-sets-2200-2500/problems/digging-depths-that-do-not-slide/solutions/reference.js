const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Network {
  constructor(size) {
    this.out = Array.from({ length: size }, () => []);
    this.to = [];
    this.room = [];
  }

  link(u, v, size) {
    this.out[u].push(this.to.length);
    this.to.push(v);
    this.room.push(size);
    this.out[v].push(this.to.length);
    this.to.push(u);
    this.room.push(0);
  }

  push(u, sink, limit) {
    if (u === sink) return limit;
    let sent = 0;
    for (; this.turn[u] < this.out[u].length; this.turn[u]++) {
      const e = this.out[u][this.turn[u]], v = this.to[e];
      if (this.room[e] === 0 || this.level[v] !== this.level[u] + 1) continue;
      const got = this.push(v, sink, Math.min(limit - sent, this.room[e]));
      this.room[e] -= got;
      this.room[e ^ 1] += got;
      sent += got;
      if (sent === limit) return sent;
    }
    return sent;
  }

  flow(source, sink) {
    let total = 0;
    for (;;) {
      this.level = new Int32Array(this.out.length).fill(-1);
      this.turn = new Int32Array(this.out.length);
      this.level[source] = 0;
      const queue = [source];
      for (const u of queue) {
        for (const e of this.out[u]) {
          if (this.room[e] && this.level[this.to[e]] < 0) {
            this.level[this.to[e]] = this.level[u] + 1;
            queue.push(this.to[e]);
          }
        }
      }
      if (this.level[sink] < 0) return total;
      total += this.push(source, sink, 1e15);
    }
  }
}

// gain[i][d] for square i = row * C + column and depth d = 0..K, with gain[i][0] = 0.
function bestDig(R, C, K, T, P, gain) {
  const source = R * C * K, sink = source + 1;
  const net = new Network(source + 2);
  let total = 0;
  for (let i = 0; i < R * C; i++) {
    const r = Math.floor(i / C), c = i % C;
    const dark = (r + c) % 2 === 0;
    const top = Math.max(...gain[i]);
    total += top;
    for (let d = 0; d <= K; d++) {
      // the node i * K + x - 1 says "depth is at least x", for x = 1..K
      const low = i * K + d - 1;
      if (dark) net.link(d === 0 ? source : low, d === K ? sink : low + 1, top - gain[i][d]);
      else net.link(d === K ? source : low + 1, d === 0 ? sink : low, top - gain[i][d]);
    }
    if (!dark) continue;
    for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
      const row = r + dr, column = c + dc, j = row * C + column;
      if (row < 0 || row >= R || column < 0 || column >= C) continue;
      for (let x = T + 1 - K; x <= K; x++) {
        const y = T + 1 - x; // one unit is paid when depth i >= x and depth j >= y
        net.link(x <= 0 ? source : i * K + x - 1, y <= 0 ? sink : j * K + y - 1, P);
      }
    }
  }
  return total - net.flow(source, sink);
}

const [R, C, K, T, P] = data;
const gain = [];
for (let i = 0; i < R * C; i++) gain.push([0, ...data.slice(5 + i * K, 5 + i * K + K)]);
console.log(bestDig(R, C, K, T, P, gain));
