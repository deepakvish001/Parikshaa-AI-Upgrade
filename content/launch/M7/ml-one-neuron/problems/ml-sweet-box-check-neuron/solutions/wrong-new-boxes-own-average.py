import sys
import numpy as np


def check_boxes(X, y, X_new):
    mean = X.mean(axis=0)
    spread = X.std(axis=0)
    spread = np.where(spread < 1e-9, 1.0, spread)
    A = (X - mean) / spread
    own = X_new.std(axis=0)
    B = (X_new - X_new.mean(axis=0)) / np.where(own < 1e-9, 1.0, own)
    w, b = np.zeros(X.shape[1]), 0.0
    for _ in range(400):
        p = 0.5 * (1 + np.tanh((A @ w + b) / 2))
        g = (p - y) / len(y)
        w = w - 1.5 * (A.T @ g)
        b = b - 1.5 * g.sum()
    return (B @ w + b >= 0).astype(int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        said = check_boxes(rows[:, :d], rows[:, d], X_new)
        print(" ".join(str(int(v)) for v in said))


main()
