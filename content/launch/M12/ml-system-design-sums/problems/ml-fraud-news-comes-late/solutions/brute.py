import sys


def true_fraud_rate(curve, rides, age, seen):
    total = sum(curve)
    days = []
    hidden = 0.0
    for r, a, s in zip(rides, age, seen):
        known = 0
        for d, k in enumerate(curve):
            if d <= a:
                known += k
        days.append((r / 1000 * known / total, s))
        hidden += r / 1000 * (total - known) / total

    def slope(p):
        up = 0.0
        for size, s in days:
            if size > 0:
                up += s / p - size
        return up

    if all(size == 0 for size, s in days) or all(s == 0 for size, s in days):
        return 0.0, 0.0, 0.0
    lo, hi = 1.0, 1.0
    while slope(lo) < 0:
        lo /= 2
    while slope(hi) > 0:
        hi *= 2
    for _ in range(100):
        mid = (lo + hi) / 2
        if slope(mid) > 0:
            lo = mid
        else:
            hi = mid
    p = (lo + hi) / 2
    bend = sum(s / p / p for size, s in days if size > 0)
    return p, bend ** -0.5, p * hidden


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        c, m = int(data[at]), int(data[at + 1])
        at += 2
        curve = [int(x) for x in data[at:at + c]]
        at += c
        cols = []
        for _ in range(3):
            cols.append([int(x) for x in data[at:at + m]])
            at += m
        print("%.6f %.6f %.6f" % true_fraud_rate(curve, *cols))


main()
