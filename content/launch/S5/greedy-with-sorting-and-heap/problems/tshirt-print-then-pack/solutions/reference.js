const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Two stations in a row: the printer, then the packing table, both in the same order.
// Johnson's rule: orders that print faster than they pack go first, shortest print first;
// the others go last, longest pack first. Times stay below 2^53, so a Number is exact.
function fastestFinish(printTime, packTime) {
  const n = printTime.length;
  const front = [];
  const back = [];
  for (let i = 0; i < n; i++) (printTime[i] < packTime[i] ? front : back).push(i);
  front.sort((x, y) => printTime[x] - printTime[y]);
  back.sort((x, y) => packTime[y] - packTime[x]);
  let printer = 0;
  let packer = 0;
  for (const i of front.concat(back)) {
    printer += printTime[i];
    packer = Math.max(packer, printer) + packTime[i];
  }
  return packer;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const printTime = new Array(n);
  const packTime = new Array(n);
  for (let i = 0; i < n; i++) {
    printTime[i] = Number(data[pos++]);
    packTime[i] = Number(data[pos++]);
  }
  out.push(String(fastestFinish(printTime, packTime)));
}
process.stdout.write(out.join("\n") + "\n");
