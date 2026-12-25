const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// beat[i][j] === "1" means sari i+1 beat sari j+1. Return the ring (1-based) or [].
function winningRing(n, beat) {
  const ring = [0];
  const inside = new Uint8Array(n);
  inside[0] = 1;
  const wins = new Int32Array(n);
  const lost = new Int32Array(n);
  for (let v = 0; v < n; v++) {
    wins[v] = beat[v][0] === "1" ? 1 : 0;
    lost[v] = beat[0][v] === "1" ? 1 : 0;
  }
  const add = (v, pos) => {
    ring.splice(pos, 0, v);
    inside[v] = 1;
    for (let u = 0; u < n; u++) {
      if (beat[u][v] === "1") wins[u]++;
      else if (u !== v) lost[u]++;
    }
  };
  while (ring.length < n) {
    let mixed = -1;
    for (let v = 0; v < n && mixed < 0; v++) if (!inside[v] && wins[v] && lost[v]) mixed = v;
    if (mixed >= 0) {
      const size = ring.length;
      for (let i = 0; i < size; i++) {
        if (beat[ring[i]][mixed] === "1" && beat[mixed][ring[(i + 1) % size]] === "1") {
          add(mixed, i + 1);
          break;
        }
      }
      continue;
    }
    let low = -1;
    let high = -1;
    for (let b = 0; b < n && low < 0; b++) {
      if (inside[b] || !lost[b]) continue;
      for (let a = 0; a < n; a++)
        if (!inside[a] && wins[a] && beat[b][a] === "1") {
          low = b;
          high = a;
          break;
        }
    }
    if (low < 0) return [];
    add(low, 1);
    add(high, 2);
  }
  return ring.map((v) => v + 1);
}

const n = Number(data[0]);
const beat = data.slice(1);
const ring = winningRing(n, beat);
console.log(ring.length ? ring.join(" ") : "-1");
