const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// fights is a list of [u, v]. Return [vet, sunny].
function splitYards(n, fights) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of fights) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const side = new Int32Array(n + 1).fill(-1);
  let vet = 0;
  let sunny = 0;
  for (let s = 1; s <= n; s++) {
    if (side[s] >= 0) continue;
    side[s] = 0;
    const group = [s];
    const colours = [1, 0];
    let ok = true;
    for (let i = 0; i < group.length; i++) {
      const x = group[i];
      for (const y of adj[x]) {
        if (side[y] < 0) {
          side[y] = 1 - side[x];
          colours[side[y]]++;
          group.push(y);
        } else if (side[y] === side[x]) {
          ok = false;
        }
      }
    }
    if (ok) sunny += Math.max(colours[0], colours[1]);
    else vet += group.length;
  }
  return [vet, sunny];
}

const fights = [];
for (let i = 0; i < data[1]; i++) fights.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(splitYards(data[0], fights).join(" "));
