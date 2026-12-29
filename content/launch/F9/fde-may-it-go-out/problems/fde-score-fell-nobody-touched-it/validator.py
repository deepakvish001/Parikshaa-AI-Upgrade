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
    need(set(c) == {"last", "now", "alarm"} and 1 <= c["alarm"] <= 100, "last, now and alarm")
    for month in (c["last"], c["now"]):
        need(1 <= len(month) <= 20, "1 to 20 kinds in a month")
        for r in month.values():
            need(set(r) == {"came", "checked", "right"}, "came, checked and right")
            need(1 <= r["checked"] <= r["came"] <= 100000 and r["checked"] <= 500 and 0 <= r["right"] <= r["checked"], "came, checked or right out of range")

need(AT == len(DATA), "extra lines at the end")
