const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const START = 213, PERIOD = 36, TABLE = 500;
const number = [];

function build() {
  for (let n = 0; n < TABLE; n++) {
    const reach = new Uint8Array(256);
    for (let m = n - 4; m <= n - 3; m++)
      for (let a = 0; 2 * a <= m; a++) reach[number[a] ^ number[m - a]] = 1;
    let value = 0;
    while (reach[value]) value++;
    number.push(value);
  }
}

function grundy(n) {
  return n < TABLE ? number[n] : number[START + ((n - START) % PERIOD)];
}

// how many a in 0..m have grundy(a) ^ grundy(m - a) == need
function ways(m, need) {
  let total = 0;
  if (m < 2 * START) {
    for (let a = 0; a <= m; a++) if ((number[a] ^ number[m - a]) === need) total++;
    return total;
  }
  for (let a = 0; a < START; a++) if ((number[a] ^ grundy(m - a)) === need) total++;
  total *= 2;
  const room = m - 2 * START;
  for (let j = 0; j < PERIOD && j <= room; j++)
    if ((number[START + j] ^ grundy(m - START - j)) === need) total += Math.floor((room - j) / PERIOD) + 1;
  return total;
}

function winningPulls(trains) {
  build();
  let everything = 0;
  for (const n of trains) everything ^= grundy(n);
  let total = 0;
  for (const n of trains) {
    const need = everything ^ grundy(n);
    for (const cut of [3, 4]) if (n >= cut) total += ways(n - cut, need);
  }
  return total;
}

console.log(String(winningPulls(data.slice(1, data[0] + 1))));
