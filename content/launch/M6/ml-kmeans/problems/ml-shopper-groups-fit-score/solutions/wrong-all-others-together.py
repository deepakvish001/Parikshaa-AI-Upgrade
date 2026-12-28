import sys
import numpy as np


def fit_score(shoppers, group):
    n = len(shoppers)
    names, g, size = np.unique(group, return_inverse=True, return_counts=True)
    if len(names) == 1:
        return 0.0, np.zeros(1)
    square = np.zeros((n, n))
    for col in shoppers.T:
        square += (col[:, None] - col[None, :]) ** 2
    dist = np.sqrt(square)
    order = np.argsort(g, kind="stable")
    first = np.cumsum(size) - size
    sums = np.add.reduceat(dist[:, order], first, axis=1)
    me = np.arange(n)
    a = sums[me, g] / np.maximum(size[g] - 1, 1)
    means = sums / size
    means[me, g] = np.inf
    b = (sums.sum(axis=1) - sums[me, g]) / (n - size[g])
    top = np.maximum(a, b)
    s = np.where(top > 0, (b - a) / np.where(top > 0, top, 1.0), 0.0)
    s[size[g] == 1] = 0.0
    return s.mean(), np.bincount(g, weights=s) / size


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        shoppers = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        group = np.array(data[at:at + n], dtype=np.int64)
        at += n
        mean, per = fit_score(shoppers, group)
        print("%.6f" % mean)
        print(" ".join("%.6f" % v for v in per))


main()
