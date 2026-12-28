import sys
import numpy as np


def reach_the_big_run(sizes, losses, big):
    good = losses > 0
    x = np.log(sizes)
    y = np.log(np.where(good, losses, 1.0))
    count = good.sum(axis=1)
    mean_x = (good * x).sum(axis=1) / count
    mean_y = y.sum(axis=1) / count
    dx = (x - mean_x[:, None]) * good
    low = np.where(good, x, np.inf).argmin(axis=1)
    high = np.where(good, x, -np.inf).argmax(axis=1)
    row = np.arange(len(losses))
    slope = (y[row, high] - y[row, low]) / (x[high] - x[low])
    mean_x, mean_y = x[low], y[row, low]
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
