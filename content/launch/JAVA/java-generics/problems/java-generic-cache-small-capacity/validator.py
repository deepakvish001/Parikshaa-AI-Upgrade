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


import re
c, q = ints(2, 1)
need(c <= 1000 and q <= 20000, "c or q is too large")
for _ in range(q):
    part = line().split()
    w = part[0]
    need(w in ("P", "G", "N", "F") and len(part) == (3 if w in ("P", "N") else 2), "bad line")
    if w in ("P", "G"):
        need(all(1 <= int(v) <= 10 ** 6 for v in part[1:]), "number out of range")
    else:
        need(all(re.fullmatch("[a-z]{1,8}", v) for v in part[1:]), "bad word")

need(AT == len(DATA), "extra lines at the end")
