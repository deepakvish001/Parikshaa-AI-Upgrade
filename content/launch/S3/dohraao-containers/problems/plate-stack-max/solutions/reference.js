// 2 arrays used as stacks: plates holds the weights and best[i] the heaviest of plates 0..i.
// push and pop on a JavaScript array are O(1) at the end. Weights up to 10^6 are exact numbers.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
let pos = 1;
const plates = [];
const best = [];
const out = new Array(q);
for (let i = 0; i < q; i++) {
  if (data[pos] === "+") {
    const w = Number(data[pos + 1]);
    pos += 2;
    plates.push(w);
    best.push(best.length === 0 || w > best[best.length - 1] ? w : best[best.length - 1]);
  } else {
    pos += 1;
    if (plates.length > 0) {
      plates.pop();
      best.pop();
    }
  }
  out[i] = best.length > 0 ? best[best.length - 1] : "EMPTY";
}
process.stdout.write(out.join("\n") + "\n");
