import sys
import numpy as np


def restore_step(X, M, fill, W, b, V, c, w):
    s = np.where(M == 1, fill, X)
    h = np.maximum(0.0, s @ W + b)
    y = h @ V + c
    off = y - X
    n_hidden = max(1.0, M.sum())
    n_visible = max(1.0, (1 - M).sum())
    hidden = ((off ** 2 * M).sum(axis=1) / np.maximum(1.0, M.sum(axis=1))).mean()
    visible = (off ** 2 * (1 - M)).sum() / n_visible
    share = w * M / n_hidden + (1 - w) * (1 - M) / n_visible
    grad = 2 * h.T @ (off * share)
    return w * hidden + (1 - w) * visible, hidden, visible, grad


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64)
        at += rows * cols
        return part.reshape(rows, cols)

    for _ in range(int(data[0])):
        n, d, k = (int(v) for v in data[at:at + 3])
        fill, w = float(data[at + 3]), float(data[at + 4])
        at += 5
        X, M, W = table(n, d), table(n, d), table(d, k)
        b, V, c = table(1, k)[0], table(k, d), table(1, d)[0]
        loss, hidden, visible, grad = restore_step(X, M, fill, W, b, V, c, w)
        print("%.6f %.6f %.6f" % (loss, hidden, visible))
        for row in grad:
            print(" ".join("%.6f" % v for v in row))


main()
