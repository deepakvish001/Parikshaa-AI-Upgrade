const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// c is an array of BigInt. Return the needed command numbers, increasing.
function neededCommands(c) {
  const low = new Int32Array(60), high = new Int32Array(60);
  const madeLow = new Int32Array(60), madeHigh = new Int32Array(60);
  const have = new Uint8Array(60);
  const owner = [];
  let goneLow = 0, goneHigh = 0;
  for (let i = 0; i < c.length; i++) {
    let a = Number(c[i] & 0x3fffffffn), b = Number(c[i] >> 30n);
    let ul = 0, uh = 0, top = -1;
    for (let bit = 59; bit >= 0; bit--) {
      const set = bit >= 30 ? (b >> (bit - 30)) & 1 : (a >> bit) & 1;
      if (!set) continue;
      if (!have[bit]) {
        top = bit;
        break;
      }
      a ^= low[bit];
      b ^= high[bit];
      ul ^= madeLow[bit];
      uh ^= madeHigh[bit];
    }
    if (top >= 0) {
      const k = owner.length;
      have[top] = 1;
      low[top] = a;
      high[top] = b;
      madeLow[top] = k < 30 ? ul | (1 << k) : ul;
      madeHigh[top] = k >= 30 ? uh | (1 << (k - 30)) : uh;
      owner.push(i + 1);
    } else {
      goneLow |= ul;
      goneHigh |= uh;
    }
  }
  return owner.filter((_, k) => !(k < 30 ? (goneLow >> k) & 1 : (goneHigh >> (k - 30)) & 1));
}

const found = neededCommands(data.slice(1).map((x) => BigInt(x)));
console.log(found.length);
if (found.length) console.log(found.join(" "));
