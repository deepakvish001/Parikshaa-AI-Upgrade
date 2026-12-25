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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]

import re
home, old, new = line(), line(), line()
for w in (home, old, new):
    need(1 <= len(w) <= 20 and w == w.strip() and all(c.isalpha() or c == " " for c in w), "bad word")
(n,) = ints(1, 1, 100)
for _ in range(n):
    s = raw()
    need(len(s) <= 300 and re.fullmatch(r"[A-Za-z0-9 \-]*,[A-Za-z0-9 \-]*-\d{6}", s) is not None, "bad label")

need(AT == len(DATA), "extra lines at the end")
