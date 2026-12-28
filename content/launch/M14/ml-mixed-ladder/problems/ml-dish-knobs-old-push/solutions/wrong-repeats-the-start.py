import sys
import numpy as np


def set_knobs(flat, steep, shrink, stiff, start):
    lo, hi = np.sqrt(flat), np.sqrt(steep)
    a = 4.0 / (lo + hi) ** 2
    r = (hi - lo) / (hi + lo)
    b = r * r
    promise = 1
    while r ** promise * shrink > 1.000001:
        promise += 1
    goal = 1.000001 * np.sqrt((start * start).sum())
    keep = 1.0 + b - a * stiff
    old, now = start, start - a * stiff * start + b * start
    k = 1
    while np.sqrt((now * now).sum()) * shrink > goal:
        old, now = now, keep * now - b * old
        k += 1
    return a, b, promise, k


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, flat, steep, shrink = int(data[at]), float(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        stiff = np.array(data[at:at + d], dtype=np.float64)
        at += d
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        a, b, promise, k = set_knobs(flat, steep, shrink, stiff, start)
        print("%.9f %.9f %d %d" % (a, b, promise, k))


main()
