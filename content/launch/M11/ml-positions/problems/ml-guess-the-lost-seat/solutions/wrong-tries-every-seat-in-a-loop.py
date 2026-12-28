import math
import sys
import numpy as np


def find_seats(x, y, P, base):
    n, d = x.shape
    speeds = [base ** (-j / d) for j in range(0, d, 2)]
    cos = [[math.cos(p * w) for w in speeds] for p in range(P)]
    sin = [[math.sin(p * w) for w in speeds] for p in range(P)]
    seats, misses = [], []
    for u, v in zip(x.tolist(), y.tolist()):
        pairs = list(zip(u[0::2], u[1::2], v[0::2], v[1::2]))
        seat, best = 0, None
        for p in range(P):
            miss = 0.0
            for (a, b, e, f), c, s in zip(pairs, cos[p], sin[p]):
                miss += (a * c - b * s - e) ** 2 + (a * s + b * c - f) ** 2
            if best is None or miss < best - 1e-6:
                seat, best = p, miss
        seats.append(seat)
        misses.append(best)
    return np.array(seats), np.array(misses)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, P, base = [int(x) for x in data[at:at + 4]]
        at += 4
        table = np.array(data[at:at + 2 * n * d], dtype=np.float64).reshape(n, 2 * d)
        at += 2 * n * d
        seat, miss = find_seats(table[:, :d].copy(), table[:, d:].copy(), P, base)
        for s, m in zip(np.asarray(seat).tolist(), np.asarray(miss).tolist()):
            print("%d %.6f" % (s, m))


main()
