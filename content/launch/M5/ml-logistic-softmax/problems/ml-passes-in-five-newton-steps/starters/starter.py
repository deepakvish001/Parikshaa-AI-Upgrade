import sys
import numpy as np


def newton_passes(X, y, lam, start, steps):
    return np.zeros(steps), start.copy()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        start = np.array(data[at:at + d + 1], dtype=np.float64)
        at += d + 1
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        values, v = newton_passes(table[:, :d], table[:, d].astype(np.int64), lam, start, steps)
        print(" ".join("%.9f" % x for x in values))
        print(" ".join("%.9f" % x for x in v))


main()
