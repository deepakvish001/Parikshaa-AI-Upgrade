const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
  "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

// Return the English words for 0 <= x <= 999999999999.
function numberInWords(x) {
  if (x === 0) return "Zero";
  const words = [];
  for (const [value, name] of [[1e9, "Billion"], [1e6, "Million"], [1e3, "Thousand"], [1, ""]]) {
    const group = Math.floor(x / value) % 1000;
    if (group === 0) continue;
    if (group >= 100) words.push(ONES[Math.floor(group / 100)], "Hundred");
    let rest = group % 100;
    if (rest >= 20) {
      words.push(TENS[Math.floor(rest / 10)]);
      rest %= 10;
    }
    if (rest) words.push(ONES[rest]);
    if (name) words.push(name);
  }
  return words.join(" ");
}

console.log(data.slice(1, data[0] + 1).map(numberInWords).join("\n"));
