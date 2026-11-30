const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

const A = "a".charCodeAt(0);

// Every letter moves k places forward; after 'z' we start again at 'a'.
function shiftWord(s, k) {
  const shift = k % 26;
  const res = [];
  for (let i = 0; i < s.length; i++) {
    const pos = s.charCodeAt(i) - A;
    const newPos = (pos + shift) % 26;
    res.push(String.fromCharCode(A + newPos));
  }
  return res.join("");
}

const s = data[0];
const k = Number(data[1]);
process.stdout.write(shiftWord(s, k) + "\n");
