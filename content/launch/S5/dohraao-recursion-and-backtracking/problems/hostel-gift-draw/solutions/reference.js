const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const n = Number(data[0]);
const room = [0];
for (let k = 1; k <= n; k++) room.push(Number(data[k]));
const p = new Array(n + 1).fill(0);
const used = new Array(n + 1).fill(false);
const ways = [];

function giveFrom(i) {
  // Friends 1..i-1 already have a receiver. Choose one for friend i.
  if (i > n) {
    ways.push(p.slice(1).join(" "));
    return;
  }
  // Increasing order of receivers gives dictionary order.
  for (let v = 1; v <= n; v++) {
    if (used[v] || v === i || v === room[i]) continue;
    p[i] = v;
    used[v] = true;
    giveFrom(i + 1);
    used[v] = false; // undo
  }
}

giveFrom(1);
process.stdout.write([String(ways.length)].concat(ways).join("\n") + "\n");
