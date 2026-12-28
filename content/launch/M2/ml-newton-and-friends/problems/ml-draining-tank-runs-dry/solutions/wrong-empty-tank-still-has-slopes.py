import sys
import numpy as np


def fit_tank(t, h, start, steps):
    p = np.array(start, dtype=np.float64)
    sums = np.empty(steps + 1)
    for step in range(steps + 1):
        u = np.maximum(0.0, p[0] - p[1] * t)
        miss = h - p[2] - u ** 2
        sums[step] = miss @ miss
        if step == steps:
            break
        v = p[0] - p[1] * t
        J = np.column_stack((2 * v, -2 * t * v, np.ones(len(t))))
        change = np.linalg.lstsq(J, miss, rcond=None)[0]
        p = p + change
    return p, sums, p[0] / p[1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, steps = int(data[at]), int(data[at + 1])
        start = np.array(data[at + 2:at + 5], dtype=np.float64)
        at += 5
        t = np.array(data[at:at + n], dtype=np.float64)
        h = np.array(data[at + n:at + 2 * n], dtype=np.float64)
        at += 2 * n
        p, sums, dry = fit_tank(t, h, start, steps)
        print("%.9f %.9f %.9f %.9f" % (p[0], p[1], p[2], dry))
        print(" ".join("%.9f" % v for v in sums))


main()
