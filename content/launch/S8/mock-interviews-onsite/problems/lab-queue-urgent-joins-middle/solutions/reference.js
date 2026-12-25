const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ops: [kind, x] pairs; x is 0 for "S". Return the answers of the S events.
function serveTokens(ops) {
  const size = 2 * ops.length + 5;
  const front = new Int32Array(size), back = new Int32Array(size);
  let fh = ops.length + 2, ft = fh, bh = fh, bt = fh;
  const served = [];
  for (const [kind, x] of ops) {
    if (kind === "J") back[bt++] = x;
    else if (kind === "U") front[ft++] = x;
    else served.push(fh === ft ? -1 : front[fh++]);
    if (ft - fh > bt - bh + 1) back[--bh] = front[--ft];
    else if (ft - fh < bt - bh) front[ft++] = back[bh++];
  }
  return served;
}

const ops = [];
let i = 1;
for (let e = 0; e < Number(data[0]); e++) {
  if (data[i] === "S") {
    ops.push(["S", 0]);
    i += 1;
  } else {
    ops.push([data[i], Number(data[i + 1])]);
    i += 2;
  }
}
console.log(serveTokens(ops).join(" "));
