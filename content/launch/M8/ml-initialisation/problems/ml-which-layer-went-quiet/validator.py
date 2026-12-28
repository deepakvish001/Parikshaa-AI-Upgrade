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


import math
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    r, c = ints(2, 1, 20000)
    need(2 <= c <= 200, "2 to 200 layers")
    total += r * c
    for _ in range(r):
        row = [float(x) for x in line().split()]
        need(len(row) == c and all(v == 0 or 0.99e-300 <= v <= 1.01e300 for v in row), "L norms, 0 or from 1e-300 to 1e300")
        p = [(i, math.log10(v)) for i, v in enumerate(row) if v > 0]
        if len(p) > 1:
            mx, my = sum(a for a, _ in p) / len(p), sum(b for _, b in p) / len(p)
            s = sum((a - mx) * (b - my) for a, b in p) / sum((a - mx) ** 2 for a, _ in p) * (c - 1)
            need(abs(abs(s) - 3) >= 0.000001, "the growth over the run is not at the border")
need(total <= 60000, "at most 60000 norms in all")

need(AT == len(DATA), "extra lines at the end")
