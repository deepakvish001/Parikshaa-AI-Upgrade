import sys
import numpy as np


def fit_tank(t, h, start, steps):
    return start, np.zeros(steps + 1), 0.0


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
