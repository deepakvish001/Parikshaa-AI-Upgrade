const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function hideNumbers(message, k) {
  const out = message.split("");
  const n = message.length;
  const digit = (p) => p < n && message[p] >= "0" && message[p] <= "9";
  let i = 0;
  while (i < n) {
    if (!digit(i)) {
      i++;
      continue;
    }
    let end = i;
    let digits = 1;
    while (true) {
      if (digit(end + 1)) end += 1;
      else if ((message[end + 1] === "-" || message[end + 1] === ".") && digit(end + 2)) end += 2;
      else break;
      digits++;
    }
    if (digits >= k) {
      let left = digits - 2;
      for (let p = i; p <= end && left > 0; p++) {
        if (digit(p)) {
          out[p] = "*";
          left--;
        }
      }
    }
    i = end + 1;
  }
  return out.join("");
}

console.log(hideNumbers(data[1], Number(data[0])));
