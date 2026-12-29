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
t = ints(1, 1, 200)[0]
for _ in range(t):
    steps = json.loads(line())
    need(1 <= len(steps) <= 40, "1 to 40 steps")
    last = 0
    for s in steps:
        need(set(s) in ({"file", "rows"}, {"fixes"}), "a file with rows, or fixes")
        if "fixes" in s:
            need(len(s["fixes"]) <= 100, "0 to 100 fixes")
            for f in s["fixes"]:
                need(set(f) == {"hold", "cells"} and set(f["cells"]) <= {"id", "class", "age"}, "hold, and cells of a row")
            continue
        need(last < s["file"] <= 1000, "file numbers grow, up to 1000")
        last = s["file"]
        need(len(s["rows"]) <= 100, "0 to 100 rows")
        need(all(set(r) == {"row", "cells"} and set(r["cells"]) == {"id", "class", "age"} and 2 <= r["row"] <= 5000 for r in s["rows"]), "row and its three cells")
        rows = [r["row"] for r in s["rows"]]
        ids = [r["cells"]["id"] for r in s["rows"] if r["cells"]["id"]]
        need(len(set(rows)) == len(rows) and len(set(ids)) == len(ids), "a row number or an ID is there twice in one file")

need(AT == len(DATA), "extra lines at the end")
