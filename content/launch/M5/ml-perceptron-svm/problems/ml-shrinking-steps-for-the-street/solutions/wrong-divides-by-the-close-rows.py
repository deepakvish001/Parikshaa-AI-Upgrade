import sys
import numpy as np


def train_with_shrinking_steps(X, y, lam, batches):
    w = np.zeros(X.shape[1])
    signed = X * y[:, None]
    k = batches.shape[1]
    limit = 1 / np.sqrt(lam)
    for t, batch in enumerate(batches, start=1):
        rows = signed[batch]
        close = rows @ w < 1 - 1e-9
        w = (1 - 1 / t) * w + (close @ rows) / (lam * t * max(1, close.sum()))
        length = np.sqrt(w @ w)
        if length > limit:
            w = w * (limit / length)
    cost = lam / 2 * (w @ w) + np.maximum(0.0, 1 - signed @ w).mean()
    return w, cost


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, T, k = (int(v) for v in data[at:at + 4])
        lam = float(data[at + 4])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        batches = np.array(data[at:at + T * k], dtype=np.int64).reshape(T, k)
        at += T * k
        w, cost = train_with_shrinking_steps(table[:, :d].copy(), table[:, d].copy(), lam, batches)
        print(" ".join("%.9f" % (v + 0.0) for v in [cost, *w]))


main()
