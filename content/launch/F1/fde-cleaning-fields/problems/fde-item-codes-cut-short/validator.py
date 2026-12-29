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

def record():
    """A JSON line as it is: two spaces together are part of the data here."""
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    need(DATA[AT - 1] == DATA[AT - 1].strip(), "spaces at an end")
    return json.loads(DATA[AT - 1])


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = record()
    need(set(c) == {"width", "cells"}, "width and cells")
    need(3 <= c["width"] <= 12 and len(c["cells"]) <= 200, "width or number of cells out of range")
    for x in c["cells"]:
        if isinstance(x, str):
            need(re.fullmatch(r"[A-Z0-9.\-]{1,20}", x.strip(" ")) is not None and len(x) <= 26, "text of A to Z, 0 to 9, - and .")
        else:
            need(isinstance(x, (int, float)) and not isinstance(x, bool) and 0 <= x < 10 ** 12 and x == int(x), "a whole number below 10^12")

need(AT == len(DATA), "extra lines at the end")
