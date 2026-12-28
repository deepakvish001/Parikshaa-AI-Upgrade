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
farms = drops = 0
for _ in range(t):
    n, b, d = ints(3, 1, 20000)
    need(b <= 50 and d <= 6, "B and d in range")
    farms += n
    drops += n * b
    for _ in range(n):
        ints(b, 0, 1000000)
    for _ in range(n):
        row = line().split()
        need(len(row) == d and all(v == "nan" or -1000 <= float(v) <= 1000 for v in row), "d readings in range or nan")
need(farms <= 20000 and drops <= 200000, "the sums of n and of n times B are in range")

need(AT == len(DATA), "extra lines at the end")
