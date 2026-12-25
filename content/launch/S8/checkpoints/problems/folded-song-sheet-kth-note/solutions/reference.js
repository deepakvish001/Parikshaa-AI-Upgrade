const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// k is a BigInt
function kthNote(sheet, k) {
  const cap = 1000000000000000001n;
  const n = sheet.length;
  const length = new Array(n), close = new Int32Array(n);
  const stack = [];
  let total = 0n, number = 0;
  for (let i = 0; i < n; i++) {
    const ch = sheet[i];
    if (ch >= "0" && ch <= "9") {
      number = number * 10 + Number(ch);
    } else if (ch === "(") {
      stack.push([i, total, BigInt(number)]);
      total = 0n;
      number = 0;
    } else if (ch === ")") {
      const [start, before, times] = stack.pop();
      length[start] = total;
      close[start] = i;
      total = before + total * times;
      if (total > cap) total = cap;
    } else if (total < cap) {
      total += 1n;
    }
  }
  number = 0;
  for (let i = 0; i < n; i++) {
    const ch = sheet[i];
    if (ch >= "0" && ch <= "9") {
      number = number * 10 + Number(ch);
    } else if (ch === "(") {
      const whole = length[i] * BigInt(number);
      number = 0;
      if (k > whole) {
        k -= whole;
        i = close[i];
      } else {
        k = ((k - 1n) % length[i]) + 1n;
      }
    } else if (ch !== ")") {
      if (k === 1n) return ch;
      k -= 1n;
    }
  }
  return "-";
}

console.log(kthNote(data[1], BigInt(data[0])));
