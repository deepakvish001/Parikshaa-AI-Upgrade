import sys
import numpy as np


def shed_report(X, y, keep, w):
    """The mean gradient and the mean loss over this shed's own rows with keep = 1 (zeros if it has none)."""
    use = keep == 1
    m = int(use.sum())
    if m == 0:
        return np.zeros(len(w)), 0.0
    miss = X[use] @ w - y[use]
    return 2.0 * (X[use].T @ miss) / m, float(miss @ miss) / m


def train(X, y, keep, sizes, w, lr, steps):
    ends = np.cumsum(sizes)
    sheds = [slice(e - m, e) for e, m in zip(ends, sizes)]
    counts = np.array([keep[s].sum() for s in sheds], dtype=np.float64)
    share = (counts > 0) / max((counts > 0).sum(), 1.0)
    for _ in range(steps):
        grad = np.zeros(len(w))
        for s, part in zip(sheds, share):
            grad = grad + part * shed_report(X[s], y[s], keep[s], w)[0]
        w = w - lr * grad
    loss = 0.0
    for s, part in zip(sheds, share):
        loss += part * shed_report(X[s], y[s], keep[s], w)[1]
    return w, loss


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, steps = (int(v) for v in data[at:at + 4])
        lr = float(data[at + 4])
        at += 5
        sizes = np.array(data[at:at + k], dtype=np.int64)
        at += k
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        rows = np.array(data[at:at + n * (d + 2)], dtype=np.float64).reshape(n, d + 2)
        at += n * (d + 2)
        new, loss = train(rows[:, :d], rows[:, d], rows[:, d + 1].astype(np.int64), sizes, w, lr, steps)
        print(" ".join("%.6f" % v for v in list(new) + [loss]))


main()
