import sys
import numpy as np


def train_two_penalties(X, y, lam, mix, step, steps):
    n, d = X.shape
    a, b = lam * mix, lam * (1 - mix)
    w = np.zeros(d)
    for _ in range(steps):
        slope = X.T @ (X @ w - y) / n
        v = w - step * slope
        v = v / (1 + step * b)
        w = np.sign(v) * np.maximum(np.abs(v) - step * a, 0.0)
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        lam, mix, step, steps = float(data[at + 2]), float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w = train_two_penalties(X, y, lam, mix, step, steps)
        cost = ((y - X @ w) ** 2).sum() / (2 * n) + lam * mix * np.abs(w).sum() + lam * (1 - mix) / 2 * (w * w).sum()
        print(" ".join("%.9f" % (v + 0.0) for v in w))
        print("%d %.9f" % (np.count_nonzero(np.abs(w) <= 1e-12), cost))


main()
