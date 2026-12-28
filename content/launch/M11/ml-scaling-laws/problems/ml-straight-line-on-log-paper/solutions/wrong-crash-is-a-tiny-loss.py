import sys
import numpy as np


def reach_the_big_run(sizes, losses, big):
    x = np.log(sizes)
    y = np.log(np.maximum(losses, 1e-9))
    good = np.ones(losses.shape, dtype=bool)
    count = good.sum(axis=1)
    mean_x = (good * x).sum(axis=1) / count
    mean_y = y.sum(axis=1) / count
    dx = (x - mean_x[:, None]) * good
    slope = (dx * (y - mean_y[:, None])).sum(axis=1) / (dx * dx).sum(axis=1)
    start = mean_y - slope * mean_x
    return -slope, np.exp(start), np.exp(start + slope * np.log(big))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, big = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        sizes = np.array(data[at:at + n], dtype=np.float64)
        at += n
        losses = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        b, a, guess = reach_the_big_run(sizes, losses, float(big))
        for i in range(m):
            print("%.9e %.9e %.9e" % (b[i] + 0.0, a[i], guess[i]))


main()
