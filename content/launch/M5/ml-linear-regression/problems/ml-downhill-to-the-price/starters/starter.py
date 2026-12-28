import sys
import numpy as np


def walk_downhill(X, y, rate, steps):
    # TODO: your code here
    return np.zeros(steps), 0.0, np.zeros(X.shape[1])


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
