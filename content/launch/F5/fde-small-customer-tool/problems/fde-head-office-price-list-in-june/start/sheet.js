// Reads what somebody copied out of a spreadsheet: one line for each price, the cells apart by tabs.
// Gives {line, code, name, price} for a good line, the price in paise, and {line, error} for one that cannot be used.
export function readSheet(text) {
  const seen = new Set();
  return text.split(/\r?\n/).flatMap((whole, i) => {
    if (whole.trim() === "" || /^code\t/i.test(whole)) return []; // an empty line, or the headings
    const line = i + 1;
    const [code = "", name = "", price = ""] = whole.split("\t").map((cell) => cell.trim());
    const plain = price.replace(/^₹\s*/, "").replaceAll(",", "");
    if (code === "" || name === "") return [{ line, error: "the code or the name is missing" }];
    if (!/^\d+(\.\d{1,2})?$/.test(plain)) return [{ line, error: `${code} has no price that we can read` }];
    if (seen.has(code)) return [{ line, error: `${code} stands in the sheet twice` }];
    seen.add(code);
    return [{ line, code, name, price: Math.round(Number(plain) * 100) }];
  });
}
