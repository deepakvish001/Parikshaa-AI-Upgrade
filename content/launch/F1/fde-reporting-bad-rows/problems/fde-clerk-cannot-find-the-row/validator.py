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
    need(set(c) == {"rows", "first_row", "first_col", "faults"}, "rows, first_row, first_col and faults")
    need(1 <= len(c["rows"]) <= 60 and all(len(r) <= 80 for r in c["rows"]), "1 to 60 lines of 0 to 80 cells")
    need(all(x is None or isinstance(x, str) for r in c["rows"] for x in r), "a cell is a text or null")
    need(1 <= c["first_row"] <= 5000 and 1 <= c["first_col"] <= 60, "first_row or first_col out of range")
    full = [r for r in c["rows"] if any(x and x.strip() for x in r)]
    need(len(full) >= 1, "a header")
    heads = [h for h in full[0] if h and h.strip()]
    need(len(heads) == len(set(heads)), "headings are different")
    need(len(c["faults"]) <= 40, "0 to 40 faults")
    for rec, heading in c["faults"]:
        need(0 <= rec < len(full) - 1 and (heading is None or heading in heads), "a fault names a record and a heading that are there")

need(AT == len(DATA), "extra lines at the end")
