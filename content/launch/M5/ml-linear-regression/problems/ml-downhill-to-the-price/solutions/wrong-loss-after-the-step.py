import sys
import numpy as np


def walk_downhill(X, y, rate, steps):
    n, d = X.shape
    b, w = 0.0, np.zeros(d)
    losses = np.zeros(steps)
    for k in range(steps):
        miss = b + X @ w - y
        losses[k] = miss @ miss / n
        slope_b = 2 * miss.mean()
        slope_w = 2 * (miss @ X) / n
        b = b - rate * slope_b
        w = w - rate * slope_w
        losses[k] = ((b + X @ w - y) ** 2).mean()
    return losses, b, w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps, rate = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        sold = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        losses, b, w = walk_downhill(sold[:, :d], sold[:, d], rate, steps)
        print(" ".join("%.9f" % v for v in losses))
        print(" ".join("%.9f" % v for v in [b, *w]))


main()
