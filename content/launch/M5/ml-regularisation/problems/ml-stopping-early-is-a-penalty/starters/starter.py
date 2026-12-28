import sys
import numpy as np


def stop_early(X, y, step, steps):
    # TODO: your code here
    return np.zeros(X.shape[1]), np.zeros(0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, step, steps = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w, prices = stop_early(X, y, step, steps)
        print(" ".join("%.9f" % (v + 0.0) for v in w))
        print(" ".join([str(len(prices))] + ["%.9f" % (v + 0.0) for v in prices]))


main()
