import sys
import math
import numpy as np


def gain(i, m, A, u, t):
    # the expected rise of the shipped score when variant i is run
    return 0.0


def next_run(m, A, u, t, price):
    # use gain for every variant
    return np.zeros(len(m)), 1, 0.0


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
