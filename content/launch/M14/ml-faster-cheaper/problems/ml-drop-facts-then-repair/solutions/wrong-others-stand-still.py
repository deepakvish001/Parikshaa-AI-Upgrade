import sys
import numpy as np


def trim_weights(X, y, cut):
    n, d = X.shape
    inverse = np.linalg.inv(X.T @ X)
    w = inverse @ (X.T @ y)
    used = np.ones(d, dtype=bool)
    order, rises = [], []
    for _ in range(cut):
        left = np.flatnonzero(used)
        rise = w[left] ** 2 * (X[:, left] ** 2).sum(axis=0) / n
        j = int(left[np.flatnonzero(rise <= rise.min() + 1e-7)[0]])
        order.append(j)
        rises.append(w[j] ** 2 / inverse[j, j] / n)
        lane = inverse[:, j] / inverse[j, j]
        w = w - lane * w[j]
        inverse = inverse - np.outer(lane, inverse[j])
        used[j] = False
        w[~used] = 0.0
    return order, rises, w


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, cut = (int(v) for v in data[at:at + 3])
        at += 3
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        order, rises, w = trim_weights(rows[:, :d], rows[:, d], cut)
        print(" ".join(str(int(v)) for v in order))
        print(" ".join("%.6f" % v for v in rises))
        print(" ".join("%.6f" % v for v in w))


main()
