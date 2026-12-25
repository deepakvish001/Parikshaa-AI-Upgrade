import sys


class RowError(Exception):
    def __init__(self, line, reason):
        super().__init__(line, reason)
        self.line = line
        self.reason = reason


def split_row(kind, line, text):
    if kind == "csv":
        fields = [x.strip() for x in text.split(",")]
        if len(fields) != 2:
            raise RowError(line, "fields")
        return fields
    pairs = []
    for part in text.split(";"):
        try:
            key, value = part.split("=")
        except ValueError as e:
            raise RowError(line, "pair") from e
        pairs.append((key.strip(), value.strip()))
    record = dict(pairs)
    if len(pairs) != 2 or set(record) != {"item", "qty"}:
        raise RowError(line, "keys")
    return record["item"], record["qty"]


def load_section(kind, rows, stock, tally):
    import copy
    changed = copy.deepcopy(stock)
    looked = 0
    done = False
    try:
        for line, text in rows:
            looked += 1
            item, word = split_row(kind, line, text)
            if not item:
                raise RowError(line, "item")
            try:
                qty = int(word)
            except ValueError as e:
                raise RowError(line, "qty") from e
            have = changed[item] if item in changed else stock.get(item, 0)
            if have + qty < 0:
                raise RowError(line, "stock")
            changed[item] = have + qty
        stock.update(changed)
        done = True
        return looked
    finally:
        tally["ok" if done else "failed"] += 1
        tally["rows"] += looked


def main():
    text = sys.stdin.read().split("\n")
    stock = {}
    tally = {"ok": 0, "failed": 0, "rows": 0}
    out = []
    rows = []
    for number in range(1, int(text[0]) + 1):
        line = text[number]
        if line == "[end]":
            try:
                out.append(f"{name} ok {load_section(kind, rows, stock, tally)}")
            except RowError as e:
                out.append(f"{name} line {e.line} {e.reason} {type(e.__cause__).__name__}")
        elif line.startswith("["):
            kind, name = line[1:-1].split()
            rows = []
        else:
            rows.append((number, line))
    out.append(f"tally {tally['ok']} {tally['failed']} {tally['rows']}")
    out.extend(f"{item} {stock[item]}" for item in sorted(stock))
    print("\n".join(out))


main()
