import sys
import numpy as np


def best_of_few(X, y, order, m):
    n, p = X.shape
    varies = X.min(axis=0) != X.max(axis=0)
    places = np.flatnonzero(varies[order])
    if len(places) == 0:
        return -1, 0.0, 0.0, p
    places = places[places < m]
    if len(places) == 0:
        return -1, 0.0, 0.0, p
    turned = m
    look = np.sort(order[places[:m]])
    part = X[:, look]
    by = np.argsort(part, axis=0, kind="stable")
    x = np.take_along_axis(part, by, axis=0)
    left = np.cumsum(y[by], axis=0)[:-1]
    count = np.arange(1, n)[:, None]
    gap = left / count - (y.sum() - left) / (n - count)
    fall = count * (n - count) / (n * n) * gap ** 2
    fall[x[1:] == x[:-1]] = -1.0
    top = fall.max()
    j, i = (int(v[0]) for v in np.nonzero(fall.T > top - 1e-9))
    return int(look[j]), (x[i, j] + x[i + 1, j]) / 2, top, turned


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, p, m = (int(v) for v in data[at:at + 3])
        at += 3
        X = data[at:at + n * p].reshape(n, p).copy()
        at += n * p
        y = data[at:at + n].copy()
        at += n
        order = data[at:at + p].astype(np.int64)
        at += p
        f, cut, fall, turned = best_of_few(X, y, order, m)
        print("%d %.6f %.6f %d" % (f, cut, fall, turned))


main()
