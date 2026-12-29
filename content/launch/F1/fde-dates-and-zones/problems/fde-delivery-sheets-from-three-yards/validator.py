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
from datetime import date
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"sent_on", "cells"} and len(c["cells"]) <= 200, "sent_on and at most 200 cells")
    need(2015 <= date.fromisoformat(c["sent_on"]).year <= 2035, "sent_on out of range")
    for x in c["cells"]:
        if x is not None:
            need(re.fullmatch(r"\d\d?/\d\d?/\d{4}", x), "a cell of another form")
            a, b, y = [int(p) for p in x.split("/")]
            need(1 <= a <= 31 and 1 <= b <= 31 and 2015 <= y <= 2035, "a number out of range")

need(AT == len(DATA), "extra lines at the end")
