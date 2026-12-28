import sys
import numpy as np


def mean_slope(w, X, y):
    """Slope of the mean squared loss over these rows."""
    return 2.0 * X.T @ (X @ w - y) / len(y)


def train(w, X, y, sizes, group, rate, epochs):
    w = w.copy()
    held, rows = np.zeros_like(w), 0
    for _ in range(epochs):
        at = 0
        held[:] = 0.0
        rows = 0
        for i, size in enumerate(sizes[:len(sizes) // group * group], 1):
            held += size * mean_slope(w, X[at:at + size], y[at:at + size])
            rows += size
            at += size
            if i % group == 0 or i == len(sizes):
                w -= rate * held / rows
                held[:] = 0.0
                rows = 0
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, group, epochs = [int(v) for v in data[at:at + 5]]
        rate = float(data[at + 5])
        at += 6
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        sizes = [int(v) for v in data[at:at + m]]
        at += m
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        out = train(w, table[:, :d], table[:, d], sizes, group, rate, epochs)
        print(" ".join("%.6f" % v for v in out))


main()
