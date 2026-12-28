import sys
import numpy as np


def order_gaps(X, w):
    keep = w > 0
    X, p = X[:, keep], np.ones(keep.sum()) / keep.sum()
    mean = X @ p
    away = X - mean[:, None]
    square = (away ** 2) @ p
    top = away.max(axis=1)
    power = top + np.log(np.exp(away - top[:, None]) @ p)
    logs = np.log(mean[:, None] / X) @ p
    return np.stack([square, power, logs], axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in order_gaps(X, w):
            out.append("%.9f %.9f %.9f" % tuple(row))
    print("\n".join(out))


main()
