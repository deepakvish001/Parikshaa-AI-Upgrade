import sys
import numpy as np


def fit_odds(X, y, lam, steps):
    w = np.zeros(X.shape[1])
    losses = []
    for k in range(steps + 1):
        p = 1 / (1 + np.exp(-(X @ w)))
        chance = np.where(y == 1, p, 1 - p)
        losses.append(-np.log(chance).sum() + lam / 2 * (w @ w))
        if k < steps:
            g = X.T @ (p - y) + lam * w
            H = X.T @ (X * p[:, None])
            w = w - np.linalg.inv(H) @ g
    return w, np.array(losses)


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
