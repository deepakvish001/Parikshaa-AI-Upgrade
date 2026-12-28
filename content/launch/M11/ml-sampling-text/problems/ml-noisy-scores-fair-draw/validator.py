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
    n, d, k = ints(3, 1, 20000)
    need(k <= n, "k is at most n")
    total += n * d
    need(total <= 80000, "the sum of n * d is at most 80000")
    s = [float(x) for x in line().split()]
    need(len(s) == n and all(-1000 <= x <= 1000 for x in s), "n scores from -1000 to 1000")
    for _ in range(d):
        u = [float(x) for x in line().split()]
        need(len(u) == n and all(0 <= x < 1 for x in u), "n numbers from 0 to below 1")
        v = sorted((a - math.log(-math.log(b)), a, b) for a, b in zip(s, u) if b > 0)
        need(all(y[0] - x[0] >= 1e-9 or x[1:] == y[1:] for x, y in zip(v, v[1:])), "two shaken scores are too close")

need(AT == len(DATA), "extra lines at the end")
