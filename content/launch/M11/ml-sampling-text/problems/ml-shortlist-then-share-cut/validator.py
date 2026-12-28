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
from bisect import bisect_left


def near(run, x):
    i = bisect_left(run, x)
    return any(abs(run[j] - x) < 1e-9 for j in (i - 1, i) if 0 <= j < len(run))


t = ints(1, 1, 60)[0]
total_n = total_d = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n k p d")
    n, k, p, d = int(head[0]), int(head[1]), float(head[2]), int(head[3])
    need(1 <= k <= n <= 50000 and 0 < p <= 1 and 1 <= d <= 20000, "n, k, p and d in their ranges")
    total_n += n
    total_d += d
    s = [float(x) for x in line().split()]
    need(len(s) == n and all(-1000 <= x <= 1000 for x in s), "n scores from -1000 to 1000")
    us = [float(x) for x in line().split()]
    need(len(us) == d and all(0 <= x < 1 for x in us), "d numbers from 0 to below 1")
    r = sorted(s, reverse=True)[:k]
    w = [math.exp(x - r[0]) for x in r]
    whole = math.fsum(w)
    run, a = [], 0.0
    for x in w:
        a += x / whole
        run.append(a)
    need(p == 1 or not near(run, p), "a running total is too close to p")
    kept = k if p == 1 else min(k, bisect_left(run, p) + 1)
    done = [x / run[kept - 1] for x in run[:kept]]
    need(all(u == 0 or not near(done, u) for u in us), "a running total is too close to u")
need(total_n <= 50000 and total_d <= 20000, "the sums of n and d")

need(AT == len(DATA), "extra lines at the end")
