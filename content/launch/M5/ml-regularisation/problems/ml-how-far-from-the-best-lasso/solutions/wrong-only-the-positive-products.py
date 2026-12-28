import sys
import numpy as np


def certify(X, y, lam, W):
    n = len(y)
    R = y[:, None] - X @ W.T
    square = (R * R).sum(axis=0)
    cost = square / (2 * n) + lam * np.abs(W).sum(axis=1)
    most = np.maximum((X.T @ R).max(axis=0), 0.0)
    empty = square <= 1e-12
    top = (y @ R) / np.where(empty, 1.0, square)
    limit = n * lam / np.maximum(most, 1e-300)
    c = np.clip(top, -limit, limit)
    bound = np.where(empty, 0.0, (c * (y @ R) - c * c * square / 2) / n)
    return np.stack([cost, bound, cost - bound], axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, lam = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        W = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        for row in certify(X, y, lam, W):
            print("%.9f %.9f %.9f" % tuple(row))


main()
