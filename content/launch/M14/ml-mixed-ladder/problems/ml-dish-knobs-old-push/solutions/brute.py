import sys


def slow(a, b, h):
    p = 1 + b - a * h
    q = p * p - 4 * b
    return b ** 0.5 if q <= 0 else (abs(p) + q ** 0.5) / 2


def narrow(f, lo, hi, times):
    for _ in range(times):
        x, y = lo + (hi - lo) * 0.45, lo + (hi - lo) * 0.55
        if f(x) <= f(y):
            hi = y
        else:
            lo = x
    return (lo + hi) / 2


def set_knobs(flat, steep, shrink, stiff, start):
    def worst(a, b):
        return max(slow(a, b, flat), slow(a, b, steep))

    def best_a(b):
        return narrow(lambda a: worst(a, b), 0.0, 4 / steep, 70)

    b = narrow(lambda v: worst(best_a(v), v), 0.0, 1.0, 70)
    a = best_a(b)
    r = worst(a, b)
    promise, left = 1, r
    while left * shrink > 1.000001:
        left *= r
        promise += 1
    old, now, k = list(start), list(start), 0
    goal = 1.000001 * sum(x * x for x in start) ** 0.5
    while k == 0 or sum(x * x for x in now) ** 0.5 * shrink > goal:
        fresh = [x - a * h * x + b * (x - y) for x, y, h in zip(now, old, stiff)]
        old, now = now, fresh
        k += 1
    return a, b, promise, k


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, flat, steep, shrink = int(data[at]), float(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        stiff = [float(x) for x in data[at:at + d]]
        at += d
        start = [float(x) for x in data[at:at + d]]
        at += d
        print("%.9f %.9f %d %d" % set_knobs(flat, steep, shrink, stiff, start))


main()
