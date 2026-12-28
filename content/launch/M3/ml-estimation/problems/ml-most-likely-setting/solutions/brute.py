import sys
import math


def climb(slope, lo, hi):
    for _ in range(200):
        mid = (lo + hi) / 2
        if slope(mid) > 0:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def best_setting(kind, x):
    total = 0.0
    if kind == "coin":
        p = climb(lambda q: sum(1 / q if v == 1 else -1 / (1 - q) for v in x) if 0 < q < 1 else 1 if q == 0 else -1, 0.0, 1.0)
        for v in x:
            total += math.log(p if v == 1 else 1 - p)
        return [p, total]
    if kind == "count":
        rate = climb(lambda q: sum(v / q - 1 for v in x), 0.0, max(x) + 1.0)
        for v in x:
            total -= rate
            for step in range(1, int(v) + 1):
                total += math.log(rate) - math.log(step)
        return [rate, total]
    if kind == "wait":
        rate = climb(lambda q: sum(1 / q - v for v in x), 0.0, 2000.0)
        for v in x:
            total += math.log(rate) - rate * v
        return [rate, total]
    m = climb(lambda q: sum(v - q for v in x), min(x), max(x))
    var = climb(lambda q: sum((v - m) ** 2 - q for v in x), 0.0, (max(x) - min(x)) ** 2)
    for v in x:
        total += -0.5 * math.log(2 * math.pi * var) - (v - m) ** 2 / (2 * var)
    return [m, var, total]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        kind, n = data[at], int(data[at + 1])
        at += 2
        x = [float(w) for w in data[at:at + n]]
        at += n
        print(" ".join("%.8f" % (v + 0.0) for v in best_setting(kind, x)))


main()
