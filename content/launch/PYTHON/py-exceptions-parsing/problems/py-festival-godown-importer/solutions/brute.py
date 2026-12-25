import sys


class RowError(Exception):
    def __init__(self, line, reason):
        Exception.__init__(self, reason)
        self.line = line
        self.reason = reason


def check(kind, line, text, work):
    if kind == "csv":
        cells = [c.strip() for c in text.split(",")]
        if len(cells) != 2:
            raise RowError(line, "fields")
        item, qty = cells
    else:
        parts = text.split(";")
        for p in parts:
            if p.count("=") != 1:
                raise RowError(line, "pair") from ValueError()
        keys = [p[:p.index("=")].strip() for p in parts]
        if sorted(keys) != ["item", "qty"]:
            raise RowError(line, "keys")
        values = {k: p[p.index("=") + 1:].strip() for k, p in zip(keys, parts)}
        item, qty = values["item"], values["qty"]
    if item == "":
        raise RowError(line, "item")
    try:
        number = int(qty)
    except ValueError as problem:
        raise RowError(line, "qty") from problem
    if work.get(item, 0) + number < 0:
        raise RowError(line, "stock")
    work[item] = work.get(item, 0) + number


def load_section(kind, rows, stock, tally):
    work = dict(stock)
    for i in range(len(rows)):
        try:
            check(kind, rows[i][0], rows[i][1], work)
        except RowError:
            tally["failed"] += 1
            tally["rows"] += i + 1
            raise
    stock.clear()
    stock.update(work)
    tally["ok"] += 1
    tally["rows"] += len(rows)
    return len(rows)


text = sys.stdin.read().split("\n")
m = int(text[0])
stock = {}
tally = {"ok": 0, "failed": 0, "rows": 0}
rows = []
for number in range(1, m + 1):
    line = text[number]
    if line == "[end]":
        try:
            print(name, "ok", load_section(kind, rows, stock, tally))
        except RowError as e:
            print(name, "line", e.line, e.reason, type(e.__cause__).__name__)
    elif line.startswith("["):
        kind, name = line[1:-1].split()
        rows = []
    else:
        rows.append((number, line))
print("tally", tally["ok"], tally["failed"], tally["rows"])
for item in sorted(stock):
    print(item, stock[item])
