const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// pos[i], dir[i] describe porter i + 1. Return [porter, second] for each k in ks.
function leaveOrder(L, pos, dir, ks) {
  const times = Float64Array.from(pos, (p, i) => (dir[i] === "E" ? L - p : L + p)).sort();
  const order = pos.map((p, i) => i).sort((a, b) => pos[b] - pos[a]);
  return ks.map((k) => [order[k - 1] + 1, times[k - 1]]);
}

const n = Number(data[0]), L = Number(data[1]), q = Number(data[2]);
const pos = data.slice(3, 3 + n).map(Number);
const ks = data.slice(4 + n, 4 + n + q).map(Number);
console.log(leaveOrder(L, pos, data[3 + n], ks).map((row) => row.join(" ")).join("\n"));
