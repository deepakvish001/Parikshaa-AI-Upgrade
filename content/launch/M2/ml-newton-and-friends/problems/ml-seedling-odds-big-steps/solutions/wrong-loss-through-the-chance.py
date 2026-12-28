import sys
import numpy as np


def fit_odds(X, y, lam, steps):
    n, d = X.shape
    w = np.zeros(d)
    losses = np.empty(steps + 1)
    for k in range(steps + 1):
        z = X @ w
        q = 1 / (1 + np.exp(-z))
        losses[k] = -np.sum(np.log(np.where(y == 1, q, 1 - q))) + lam / 2 * (w @ w)
        if k == steps:
            break
        small = np.exp(-np.abs(z))
        p = np.where(z >= 0, 1.0, small) / (1 + small)
        bend = small / (1 + small) ** 2
        g = X.T @ (p - y) + lam * w
        H = X.T @ (X * bend[:, None]) + lam * np.eye(d)
        w = w - np.linalg.solve(H, g)
    return w, losses


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        w, losses = fit_odds(X, y, lam, steps)
        print(" ".join("%.9f" % v for v in w))
        print(" ".join("%.9f" % v for v in losses))


main()
