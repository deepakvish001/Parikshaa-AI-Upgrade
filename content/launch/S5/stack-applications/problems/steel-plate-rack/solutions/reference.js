const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The rack: an array a of size cap, and sz = how many plates are on it.
// The top plate is a[sz - 1].
let a = [];
let sz = 0;
let cap = 0;

function pushPlate(x) {
  if (sz === cap) return false;
  a[sz] = x;
  sz++;
  return true;
}

function popPlate() {
  if (sz === 0) return -1;
  sz--;
  return a[sz];
}

function topPlate() {
  if (sz === 0) return -1;
  return a[sz - 1];
}

cap = Number(data[0]);
const q = Number(data[1]);
a = new Array(cap).fill(0);
const out = [];
let i = 2;
for (let k = 0; k < q; k++) {
  const cmd = data[i++];
  if (cmd === "put") {
    const x = Number(data[i++]);
    out.push(pushPlate(x) ? "OK" : "FULL");
  } else {
    const got = cmd === "take" ? popPlate() : topPlate();
    out.push(got === -1 ? "EMPTY" : String(got));
  }
}
process.stdout.write(out.join("\n") + "\n");
