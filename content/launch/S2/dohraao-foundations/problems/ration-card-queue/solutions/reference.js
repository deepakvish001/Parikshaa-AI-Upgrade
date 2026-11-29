const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAX_CARD = 1000000;
const cnt = new Int32Array(MAX_CARD + 1);

// A card number joins the answer at the moment its box reaches 2, so it is counted once.
function countRepeated(cards) {
  let repeated = 0;
  for (const card of cards) {
    cnt[card]++;
    if (cnt[card] === 2) repeated++;
  }
  for (const card of cards) cnt[card] = 0; // reset only the boxes this test touched
  return repeated;
}

function main() {
  let pos = 0;
  const t = Number(data[pos++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[pos++]);
    const cards = new Array(n);
    for (let k = 0; k < n; k++) cards[k] = Number(data[pos++]);
    out.push(String(countRepeated(cards)));
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
