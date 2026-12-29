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
import re
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"top", "rows"} and 1 <= c["top"] <= 10, "top and rows")
    need(len(c["rows"]) <= 60, "at most 60 rows")
    total = {}
    for r in c["rows"]:
        need(set(r) == {"item", "qty"} and r["item"] != "", "item and qty")
        need(re.fullmatch(r" ?-?(\d{1,5}|\d{1,2},\d{3}) ?", r["qty"]) is not None, "qty is not the till's text")
        total[r["item"]] = total.get(r["item"], 0) + int(r["qty"].replace(",", ""))
    need(all(abs(x) <= 99999 for x in total.values()), "a total out of range")

need(AT == len(DATA), "extra lines at the end")
