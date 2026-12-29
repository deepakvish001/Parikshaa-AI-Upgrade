import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import json
def record():
    """A line as it is: cells may hold several spaces."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return json.loads(DATA[AT - 1])
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = record()
    need(set(c) == {"cells", "first_row", "empty_words", "rare"}, "cells, first_row, empty_words and rare")
    need(len(c["cells"]) <= 300 and 1 <= c["first_row"] <= 5000 and 0 <= c["rare"] <= 100, "cells, first_row or rare out of range")
    for x in c["cells"]:
        need(x is None or (isinstance(x, str) and len(x) <= 30) or (type(x) is int and 0 <= x <= 999999999), "a cell is a text, a whole number or null")
    need(len(c["empty_words"]) <= 8 and all(w == w.lower().strip() and w for w in c["empty_words"]), "0 to 8 empty words in small letters")

need(AT == len(DATA), "extra lines at the end")
