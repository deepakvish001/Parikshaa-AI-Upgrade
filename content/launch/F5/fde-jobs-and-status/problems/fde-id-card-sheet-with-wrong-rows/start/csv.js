// "a,b\n1,2" → [["a", "b"], ["1", "2"]]. Quotes, the marks that Excel puts first, and spaces around a cell are taken care of.
export function parse(text) {
  const rows = [[]];
  const cell = /("(?:[^"]|"")*"|[^,\r\n]*)(,|\r?\n|\r?$)/y;
  cell.lastIndex = text.startsWith("\uFEFF") ? 1 : 0;
  while (true) {
    const [, raw, end] = cell.exec(text);
    rows.at(-1).push((raw.startsWith('"') ? raw.slice(1, -1).replaceAll('""', '"') : raw).trim());
    if (end === "" || end === "\r") return rows;
    if (end !== ",") rows.push([]);
  }
}

// One row as CSV text, without the line's end.
export function line(cells) {
  return cells.map((c) => (/[",\r\n]/.test(c) ? `"${String(c).replaceAll('"', '""')}"` : c)).join(",");
}
