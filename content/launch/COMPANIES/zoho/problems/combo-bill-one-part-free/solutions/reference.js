const data = require("fs").readFileSync(0, "utf8").trim();

function billTotal(slip) {
  const stack = [];
  let total = 0, parts = 0, cheap = Infinity, k = 1, number = 0;
  const add = (value) => {
    const part = k * value;
    total += part;
    cheap = Math.min(cheap, part);
    parts++;
    k = 1;
  };
  for (let i = 0; i <= slip.length; i++) {
    const ch = i < slip.length ? slip[i] : "+";
    if (ch >= "0" && ch <= "9") {
      number = number * 10 + Number(ch);
    } else if (ch === "*") {
      k = number;
      number = 0;
    } else if (ch === "(") {
      stack.push([total, parts, cheap, k]);
      total = 0;
      parts = 0;
      cheap = Infinity;
      k = 1;
    } else {
      if (number) {
        add(number);
        number = 0;
      }
      if (ch === ")") {
        const price = parts >= 3 ? total - cheap : total;
        [total, parts, cheap, k] = stack.pop();
        add(price);
      }
    }
  }
  return total;
}

console.log(String(billTotal(data)));
