import sys
import math
import numpy as np


def corner(z):
    z = abs(z)
    return math.exp(-0.5 * z * z) / math.sqrt(2.0 * math.pi) - z * 0.5 * math.erfc(z / math.sqrt(2.0))


def gain(i, m, A, u, t):
    cov = np.zeros(len(m))
    cov[i] = A[i] @ A[i]
    cov[i] += u[i] ** 2
    slope = cov / math.sqrt(cov[i] + t[i] ** 2)
    order = np.lexsort((m, slope))
    tops = []
    for a, b in zip(m[order].tolist(), slope[order].tolist()):
        start = -math.inf
        while tops:
            a0, b0, z0 = tops[-1]
            if b == b0:
                tops.pop()
                continue
            start = (a0 - a) / (b - b0)
            if start > z0:
                break
            tops.pop()
        if not tops:
            start = -math.inf
        tops.append((a, b, start))
    return sum((q[1] - p[1]) * corner(q[2]) for p, q in zip(tops, tops[1:]))


def next_run(m, A, u, t, price):
    g = np.array([gain(i, m, A, u, t) for i in range(len(m))])
    rate = 1000.0 * g / price
    best = int(np.argmax(rate))
    return g, best + 1, rate[best]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + n * (4 + d)], dtype=np.float64).reshape(n, 4 + d)
        at += n * (4 + d)
        g, best, rate = next_run(rows[:, 0].copy(), rows[:, 4:].copy(), rows[:, 1].copy(), rows[:, 2].copy(), rows[:, 3].copy())
        print(" ".join("%.8f" % x for x in g))
        print("%d %.8f" % (best, rate))


main()
