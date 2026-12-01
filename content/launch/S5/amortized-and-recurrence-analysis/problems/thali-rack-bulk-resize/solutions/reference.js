const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The rack: cap slots, size thalis on it, copies = thalis moved so far.
// Sizes stay below 2^47 and copies below about 4 * 10^14, so Numbers are exact here.
let cap = 1;
let size = 0;
let copies = 0;

// k thalis arrive one by one; one loop round per doubling.
function addThalis(k) {
  while (k > 0) {
    if (size === cap) {
      copies += size;
      cap *= 2;
    }
    const take = Math.min(cap - size, k);
    size += take;
    k -= take;
  }
}

// k thalis leave one by one; one loop round per halving.
function removeThalis(k) {
  while (k > 0) {
    if (cap === 1) {
      size -= k;
      k = 0;
      break;
    }
    const low = Math.floor(cap / 4);
    const need = size - low;
    if (k < need) {
      size -= k;
      k = 0;
    } else {
      size = low;
      k -= need;
      copies += size;
      cap /= 2;
    }
  }
}

const q = Number(data[0]);
let pos = 1;
for (let i = 0; i < q; i++) {
  const op = data[pos];
  const k = Number(data[pos + 1]);
  pos += 2;
  if (op === "+") addThalis(k);
  else removeThalis(k);
}
process.stdout.write(copies + " " + cap + "\n");
