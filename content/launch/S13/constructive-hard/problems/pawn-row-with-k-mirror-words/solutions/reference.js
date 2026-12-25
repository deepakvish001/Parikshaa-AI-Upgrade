const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the row as a string, or "-1".
function pawnRow(n, k) {
  if (k === n) return "0".repeat(n / 2) + "1".repeat(n / 2);
  if (k < 8) return "-1";
  if (k === 9 && n % 6 === 0) return n <= 18 ? "001011100101110010".slice(0, n) : "-1";
  let front = "";
  let block = "001011";
  let back = "";
  if (k === 8) {
    block = "011001";
  } else if (k === 9) {
    back = "1";
  } else if (k === 10 && n % 6 === 4) {
    block = "010110";
    back = "10";
  } else {
    const moreOnes = [0, 1, 2, 1, 2, 1][(n - k + 6) % 6];
    const p = (k - 6 - moreOnes) / 2;
    front = "0".repeat(p) + "1".repeat(p + moreOnes);
  }
  const length = n - front.length - back.length;
  return front + block.repeat(Math.floor(length / 6) + 1).slice(0, length) + back;
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(pawnRow(data[2 * i + 1], data[2 * i + 2]));
console.log(out.join("\n"));
