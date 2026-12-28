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
    first = line().split()
    need(len(first) == 3, "n, q and eps")
    n, q, eps = int(first[0]), int(first[1]), float(first[2])
    need(1 <= n <= 20000 and 1 <= q <= 2000 and 1e-9 <= eps <= 1000, "n, q or eps out of range")
    total += n * q
    need(total <= 400000, "the sum of n q is at most 400000")
    h = [float(x) for x in line().split()]
    need(len(h) == n and all(x == 0 or 0.0001 <= x <= 10000 for x in h), "n curvatures")
    etas = [float(x) for x in line().split()]
    need(len(etas) == q and all(0.0001 <= x <= 10000 for x in etas), "q step sizes")
    h = sorted(set(h))
    loud = [(x, math.log(x / (2 * eps)) / 2) for x in h if x / 2 > eps]
    for eta in etas:
        most = 0.0
        for x in h:
            need(eta * x == 2 or abs(eta * x - 2) >= 1e-4, "eta times h is too near 2")
        if eta * h[-1] >= 2:
            continue
        for x, a in loud:
            s = eta * x
            if s != 1:
                most = max(most, a / -(math.log1p(-s) if s < 1 else math.log1p(s - 2)))
        need(most == 0 or most > 1e-6 and abs(most - round(most)) > 1e-5, "a count too near a whole number")
    if loud:

        def gap(k):
            low = max(-math.expm1(-a / k) / x for x, a in loud)
            high = min((1 + math.exp(-a / k)) / x for x, a in loud)
            need(abs(low - high) > 1e-12 * high, "the best count is too near a whole number")
            return low <= high

        lo, hi = 0, 1
        while not gap(hi):
            lo, hi = hi, hi * 2
        while hi - lo > 1:
            mid = (lo + hi) // 2
            lo, hi = (lo, mid) if gap(mid) else (mid, hi)

need(AT == len(DATA), "extra lines at the end")
