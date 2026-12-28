import sys
import numpy as np


def pull_guess(y, x, m):
    gap = x.mean(axis=0) - m
    xc = x - x.mean(axis=0)
    xc[:, x.max(axis=0) == x.min(axis=0)] = 0.0
    if y.max() == y.min():
        return float(y[0]), 1.0, np.zeros(x.shape[1])
    yc = y - y.mean()
    size = (xc * xc).sum(axis=0)
    b = (xc.T @ yc) / np.where(size > 0, size, 1.0)
    rest = yc - xc @ b
    return y.mean() - gap @ b, (rest @ rest) / (yc @ yc), b


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        m = np.array(data[at:at + k], dtype=np.float64)
        at += k
        table = np.array(data[at:at + n * (k + 1)], dtype=np.float64).reshape(n, k + 1)
        at += n * (k + 1)
        mean, left, b = pull_guess(table[:, 0].copy(), table[:, 1:].copy(), m)
        print("%.8f %.8f" % (mean, left))
        print(" ".join("%.8f" % v for v in b))


main()
