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
    lines_ = json.loads(line())
    need(1 <= len(lines_) <= 200, "1 to 200 lines")
    last = 0
    for i, x in enumerate(lines_):
        need(x["kind"] in ("school", "cluster", "block") and (x["kind"] == "block") == (i == len(lines_) - 1), "one block line, at the end")
        columns = {"boys", "girls", "total"} | (set() if x["kind"] == "school" else {"schools"})
        need(set(x) == columns | {"row", "kind"}, "the columns of the line's kind")
        need(all(x[c] is None or 0 <= x[c] <= 10000000 for c in columns), "a number is out of range")
        need(x["row"] > last, "the rows grow")
        last = x["row"]

need(AT == len(DATA), "extra lines at the end")
