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
    c = json.loads(line())
    need(set(c) == {"last", "now", "columns", "limits"}, "last, now, columns and limits")
    m = c["limits"]
    need(set(m) == {"alike", "percent", "least", "points"}, "four limits")
    need(51 <= m["alike"] <= 100 and 0 <= m["percent"] <= 200 and 1 <= m["least"] <= 100 and 0 <= m["points"] <= 100, "a limit is out of range")
    need(len(c["columns"]) <= 6 and len(set(c["columns"])) == len(c["columns"]) and not {"id", "school"} & set(c["columns"]), "0 to 6 different columns")
    for rows in (c["last"], c["now"]):
        need(1 <= len(rows) <= 1000, "1 to 1000 rows")
        need(len({r["id"] for r in rows}) == len(rows), "an ID is there twice in one file")
        need(all(r["school"] and set(r) <= {"id", "school"} | set(c["columns"]) for r in rows), "id, school and the named columns")

need(AT == len(DATA), "extra lines at the end")
