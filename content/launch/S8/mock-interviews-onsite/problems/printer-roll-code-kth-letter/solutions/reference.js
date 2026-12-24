const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the k-th printed letter, or "-". k is a BigInt.
function kthLetter(code, k) {
  const cap = 10n ** 18n;
  const body = new Map(), shut = new Map(), stack = [];
  let cur = 0n;
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (ch === "[") {
      stack.push([cur, i]);
      cur = 0n;
    } else if (ch === "]") {
      const [before, start] = stack.pop();
      body.set(start, cur);
      shut.set(start, i);
      cur = before + BigInt(code[start - 1]) * cur;
      if (cur > cap) cur = cap;
    } else if (ch >= "a" && ch <= "z") {
      if (cur < cap) cur += 1n;
    }
  }
  if (k > cur) return "-";
  let i = 0;
  while (true) {
    const ch = code[i];
    if (ch >= "2" && ch <= "9") {
      const len = body.get(i + 1);
      const total = BigInt(ch) * len;
      if (k <= total) {
        k = ((k - 1n) % len) + 1n;
        i += 2;
      } else {
        k -= total;
        i = shut.get(i + 1) + 1;
      }
    } else if (k === 1n) {
      return ch;
    } else {
      k -= 1n;
      i++;
    }
  }
}

console.log(kthLetter(data[0], BigInt(data[1])));
