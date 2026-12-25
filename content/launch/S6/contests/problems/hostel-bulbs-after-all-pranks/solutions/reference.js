const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// parent[i] is the room that feeds room i, for i = 2..n. Room i is lights[i - 1].
function finalLights(n, parent, lights, pressed) {
  const flips = new Uint8Array(n + 1);
  for (const x of pressed) flips[x] ^= 1;
  for (let room = 2; room <= n; room++) flips[room] ^= flips[parent[room]];
  const result = [];
  for (let room = 1; room <= n; room++) result.push(Number(lights[room - 1]) ^ flips[room] ? "1" : "0");
  return result.join("");
}

const n = Number(data[0]);
const q = Number(data[1]);
const parent = [0, 0, ...data.slice(2, n + 1).map(Number)];
const pressed = data.slice(n + 2, n + 2 + q).map(Number);
console.log(finalLights(n, parent, data[n + 1], pressed));
