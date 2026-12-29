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
from fractions import Fraction
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"cells"} and len(c["cells"]) <= 200, "cells, at most 200")
    for x in c["cells"]:
        need(x is None or type(x) in (int, float, str), "a cell of another kind")
        if x is None:
            continue
        s = str(x)
        if isinstance(x, str) and not re.fullmatch(r"\d{5}(\.\d{1,6})?", s):
            need(re.search(r"[^\d.\s+\-eE_]", s) or not s.strip() or s.count("-") == 2, "a text that is nearly a number")
            continue
        v = Fraction(s)
        need(20000 <= v <= 60000, "number out of range")
        need((v * 10**6).denominator == 1, "more than 6 digits after the point")
        rest = v * 1440 % 1
        need(abs(rest - Fraction(1, 2)) > Fraction(1, 1000), "half way between two minutes")

need(AT == len(DATA), "extra lines at the end")
