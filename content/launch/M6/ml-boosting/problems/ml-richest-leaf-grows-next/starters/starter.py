import sys
import numpy as np


def best_cut(X, y, rows, low):
    """(gain, feature, threshold) of the best cut of these rows, or (0.0, -1, 0.0)."""
    n = len(rows)
    if n < 2 * low:
        return 0.0, -1, 0.0
    order = np.argsort(X[rows], axis=0, kind="stable")
    x = np.take_along_axis(X[rows], order, axis=0)
    total = y[rows].sum()
    left = np.cumsum(y[rows][order], axis=0)[:-1]
    k = np.arange(1, n)[:, None]
    gain = (left * n - total * k).astype(np.float64) ** 2 / (n * k * (n - k))
    ok = (x[1:] > x[:-1]) & (k >= low) & (n - k >= low)
    gain = np.where(ok, gain, 0.0)
    top = gain.max()
    if top <= 1e-9:
        return 0.0, -1, 0.0
    j, i = divmod(int(np.argmax(gain.T.ravel() >= top - 1e-9)), n - 1)
    return float(gain[i, j]), j, float((x[i, j] + x[i + 1, j]) / 2)


def grow(X, y, budget, low, style):
    return [], np.zeros(len(y), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, budget, low = (int(x) for x in data[at:at + 4])
        at += 4
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for style in ("richest", "level"):
            opened, place = grow(X, y, budget, low, style)
            size = np.maximum(np.bincount(place), 1)
            mean = np.bincount(place, weights=y) / size
            print(" ".join(map(str, [len(opened)] + list(opened))))
            print("%.6f" % ((y - mean[place]) ** 2).sum())
            print(" ".join(map(str, place)))


main()
